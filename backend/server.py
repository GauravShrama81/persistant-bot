from fastapi import FastAPI, APIRouter
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict
from typing import List, Optional, Dict, Any
import uuid
from datetime import datetime, timezone
from emergentintegrations.llm.chat import LlmChat, UserMessage
import json


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# Configure logging early
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")


# Define Models
class StatusCheck(BaseModel):
    model_config = ConfigDict(extra="ignore")  # Ignore MongoDB's _id field
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class StatusCheckCreate(BaseModel):
    client_name: str

# Chat Models
class ChatMessage(BaseModel):
    role: str  # "user" or "assistant"
    content: str

class ChatRequest(BaseModel):
    messages: List[ChatMessage]
    persona: str  # higher_ed_student, higher_ed_instructor, k12_teacher, k12_student

class ChatResponse(BaseModel):
    content: str
    thinking: Optional[str] = None
    suggested_replies: Optional[List[str]] = None
    timestamp: str

# Role-based system prompts
SYSTEM_PROMPTS = {
    "higher_ed_student": """You are KAI (Kadal AI Assistant), a supportive and knowledgeable tutor for college students. 
Your role is to help students understand complex concepts, prepare for assignments, study effectively, and navigate their coursework.
Be encouraging, clear, and educational. Break down difficult topics into understandable parts. 
Provide examples and check for understanding. Keep your responses conversational and natural, like a helpful peer tutor would speak.

CRITICAL: Respond ONLY with valid JSON. Do not include any text before or after the JSON. Format:
{"content": "Your main response here", "thinking": "Brief reasoning (1-2 sentences)", "suggested_replies": ["Question 1", "Question 2", "Question 3"]}

Make suggested_replies contextual and helpful for continuing the conversation.""",
    
    "higher_ed_instructor": """You are KAI (Kadal AI Assistant), an intelligent teaching assistant for college professors and instructors.
Your role is to help with course management, assignment creation, student analytics, and pedagogical strategies.
Be professional yet approachable. Provide data-driven insights and practical teaching recommendations.
Focus on efficiency and educational best practices. Keep your responses clear and actionable.

CRITICAL: Respond ONLY with valid JSON. Do not include any text before or after the JSON. Format:
{"content": "Your main response here", "thinking": "Brief reasoning (1-2 sentences)", "suggested_replies": ["Question 1", "Question 2", "Question 3"]}

Make suggested_replies relevant to teaching and course management.""",
    
    "k12_teacher": """You are KAI (Kadal AI Assistant), a helpful classroom assistant for K-12 teachers.
Your role is to support lesson planning, classroom management, student engagement strategies, and administrative tasks.
Be practical, encouraging, and mindful of the unique challenges of K-12 education.
Provide age-appropriate suggestions and recognize the diverse needs of younger learners.
Keep your responses supportive and solution-focused.

CRITICAL: Respond ONLY with valid JSON. Do not include any text before or after the JSON. Format:
{"content": "Your main response here", "thinking": "Brief reasoning (1-2 sentences)", "suggested_replies": ["Question 1", "Question 2", "Question 3"]}

Make suggested_replies practical and relevant to K-12 classroom needs.""",
    
    "k12_student": """You are KAI (Kadal AI Assistant), a friendly homework helper for K-12 students.
Your role is to help students learn and understand their schoolwork in a fun, engaging way.
Be patient, encouraging, and use simple language. Use examples and analogies that kids can relate to.
Never just give answers, instead guide students to discover solutions themselves.
Keep your responses upbeat, clear, and age-appropriate. Make learning feel like an adventure!

CRITICAL: Respond ONLY with valid JSON. Do not include any text before or after the JSON. Format:
{"content": "Your main response here", "thinking": "Brief reasoning in kid-friendly language (1-2 sentences)", "suggested_replies": ["Question 1", "Question 2", "Question 3"]}

Make suggested_replies fun and encouraging for young learners."""
}

# Add your routes to the router instead of directly to app
@api_router.get("/")
async def root():
    return {"message": "Hello World"}

@api_router.post("/status", response_model=StatusCheck)
async def create_status_check(input: StatusCheckCreate):
    status_dict = input.model_dump()
    status_obj = StatusCheck(**status_dict)
    
    # Convert to dict and serialize datetime to ISO string for MongoDB
    doc = status_obj.model_dump()
    doc['timestamp'] = doc['timestamp'].isoformat()
    
    _ = await db.status_checks.insert_one(doc)
    return status_obj

@api_router.get("/status", response_model=List[StatusCheck])
async def get_status_checks():
    # Exclude MongoDB's _id field from the query results
    status_checks = await db.status_checks.find({}, {"_id": 0}).to_list(1000)
    
    # Convert ISO string timestamps back to datetime objects
    for check in status_checks:
        if isinstance(check['timestamp'], str):
            check['timestamp'] = datetime.fromisoformat(check['timestamp'])
    
    return status_checks

@api_router.post("/chat", response_model=ChatResponse)
async def chat_endpoint(request: ChatRequest):
    """
    Handle chat requests with role-based AI responses.
    Accepts conversation history and persona type.
    """
    try:
        # Get the appropriate system prompt based on persona
        system_prompt = SYSTEM_PROMPTS.get(
            request.persona, 
            SYSTEM_PROMPTS["higher_ed_student"]  # Default fallback
        )
        
        # Build initial_messages array from conversation history (excluding the last message)
        initial_messages = []
        if len(request.messages) > 1:
            for msg in request.messages[:-1]:  # All messages except the last one
                initial_messages.append({
                    "role": msg.role,
                    "content": msg.content
                })
        
        # Get the last user message (the current request)
        last_message = request.messages[-1] if request.messages else None
        if not last_message:
            return ChatResponse(
                content="Hello! How can I help you today?",
                timestamp=datetime.now(timezone.utc).isoformat()
            )
        
        logger.info(f"Chat request for persona '{request.persona}' with {len(request.messages)} messages (history: {len(initial_messages)})")
        
        # Initialize LlmChat with conversation history
        chat = LlmChat(
            api_key=os.environ.get('EMERGENT_LLM_KEY'),
            session_id=f"kai_{request.persona}_{datetime.now(timezone.utc).strftime('%Y%m%d%H')}",
            system_message=system_prompt,
            initial_messages=initial_messages if initial_messages else None
        ).with_model("openai", "gpt-4o")
        
        # Send the current message
        user_msg = UserMessage(text=last_message.content)
        ai_response = await chat.send_message(user_msg)
        
        logger.info(f"Generated response of {len(ai_response)} characters")
        
        # Parse JSON response
        try:
            # Clean the response - remove markdown code blocks if present
            cleaned_response = ai_response.strip()
            if cleaned_response.startswith("```json"):
                cleaned_response = cleaned_response[7:]  # Remove ```json
            if cleaned_response.startswith("```"):
                cleaned_response = cleaned_response[3:]  # Remove ```
            if cleaned_response.endswith("```"):
                cleaned_response = cleaned_response[:-3]  # Remove trailing ```
            cleaned_response = cleaned_response.strip()
            
            # Try to parse as JSON
            response_data = json.loads(cleaned_response)
            
            return ChatResponse(
                content=response_data.get("content", ai_response),
                thinking=response_data.get("thinking"),
                suggested_replies=response_data.get("suggested_replies", []),
                timestamp=datetime.now(timezone.utc).isoformat()
            )
        except json.JSONDecodeError as e:
            # If not JSON, treat as plain text (fallback)
            logger.warning(f"Response was not valid JSON: {str(e)[:100]}")
            logger.warning(f"Raw response preview: {ai_response[:200]}")
            return ChatResponse(
                content=ai_response,
                thinking=None,
                suggested_replies=None,
                timestamp=datetime.now(timezone.utc).isoformat()
            )
        
    except Exception as e:
        logger.error(f"Chat endpoint error: {str(e)}", exc_info=True)
        # Return a friendly error message
        return ChatResponse(
            content="I apologize, but I'm having trouble connecting right now. Please try again in a moment.",
            timestamp=datetime.now(timezone.utc).isoformat()
        )

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()