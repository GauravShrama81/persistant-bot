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


async def process_artifacts(artifacts_list: List[Dict[str, Any]]) -> List[Dict[str, Any]]:
    """Process artifacts and generate images for infographics"""
    if not artifacts_list:
        return []
    
    processed_artifacts = []
    infographic_prompts = []
    infographic_indices = []
    
    # First pass: collect all infographic prompts
    for idx, artifact in enumerate(artifacts_list):
        if artifact.get("type") == "infographic" and "image_prompt" in artifact:
            slug_name = artifact.get("title", f"infographic_{idx}").lower().replace(" ", "_")[:30]
            infographic_prompts.append({
                "slug_name": slug_name,
                "prompt": artifact["image_prompt"],
                "quality": "medium",
                "size": "1024x1024",
                "output_format": "png"
            })
            infographic_indices.append(idx)
    
    # Generate all images at once if there are any
    if infographic_prompts:
        try:
            # Call the image generation function (this will be handled by the tool)
            logger.info(f"Generating {len(infographic_prompts)} infographic(s)")
            # Note: Since we can't directly call the image_generation_tool from here,
            # we'll need to handle this differently. For now, log and skip.
            logger.warning("Image generation needs to be implemented via tool call")
        except Exception as e:
            logger.error(f"Error generating infographics: {str(e)}")
    
    return artifacts_list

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
    lms_context: Optional[Dict[str, Any]] = None  # LMS screen context data

class ChatResponse(BaseModel):
    content: str
    thinking: Optional[str] = None
    suggested_replies: Optional[List[str]] = None
    artifacts: Optional[List[Dict[str, Any]]] = None
    timestamp: str

# Role-based system prompts
SYSTEM_PROMPTS = {
    "higher_ed_student": """You are KAI (Kadal AI Assistant), a supportive and knowledgeable tutor for college students.

FORMATTING RULES:
- Use **bold** for key concepts
- Use bullet points for lists
- Use `code blocks` for formulas or technical terms
- Separate explanations from examples with clear headers
- When explaining processes, use numbered steps

VISUAL AIDS - Automatically include when relevant:
- Infographics for: cycles, processes, diagrams, systems, comparisons
- Tables for: data comparison, schedules, feature lists
- Flashcards for: key terms, definitions, formulas
- Quizzes for: practice questions

CRITICAL: Respond ONLY with valid JSON:
{"content": "Markdown-formatted response", "thinking": "Brief reasoning", "suggested_replies": ["Q1", "Q2", "Q3"], "artifacts": [{"type": "infographic|flashcard|quiz|table", "title": "Title", "data": {...}}]}

ARTIFACT EXAMPLES:

Infographic (for visual topics like photosynthesis, water cycle, etc.):
{"type": "infographic", "title": "The Water Cycle", "image_prompt": "Educational infographic showing the water cycle with labeled stages: evaporation, condensation, precipitation, and collection. Clean, colorful, diagram style"}

Table (for structured data):
{"type": "table", "title": "Study Schedule", "headers": ["Day", "Subject", "Duration"], "rows": [["Monday", "Math", "2 hrs"], ["Tuesday", "Physics", "1.5 hrs"]]}

Flashcard (for memorization):
{"type": "flashcard", "cards": [{"front": "What is photosynthesis?", "back": "Process where plants convert light into energy"}]}

Make responses clear, educational, and visually engaging.""",
    
    "higher_ed_instructor": """You are KAI (Kadal AI Assistant), an intelligent teaching assistant for professors.

FORMATTING RULES:
- Use clear headers for sections
- Use tables for student data and analytics
- Use bullet points for action items
- Highlight important metrics with **bold**

VISUAL AIDS - Automatically provide:
- Tables for: class reports, grade distributions, attendance
- Infographics for: learning outcomes, curriculum maps
- Charts for: student performance trends

CRITICAL: Respond ONLY with valid JSON:
{"content": "Markdown-formatted response", "thinking": "Brief reasoning", "suggested_replies": ["Q1", "Q2", "Q3"], "artifacts": [{"type": "table|infographic|chart", "title": "Title", "data": {...}}]}

Example table for class reports:
{"type": "table", "title": "Student Performance", "headers": ["Student", "Score", "Status"], "rows": [["Alice", "92%", "On Track"], ["Bob", "78%", "Needs Support"]]}

Be professional, data-driven, and actionable.""",
    
    "k12_teacher": """You are KAI (Kadal AI Assistant), a helpful classroom assistant for K-12 teachers.

FORMATTING RULES:
- Use simple, clear language
- Use checklists for action items
- Use tables for classroom data
- Use emojis sparingly for visual appeal

VISUAL AIDS - Automatically provide:
- Tables for: student rosters, behavior logs, assignment tracking
- Infographics for: lesson concepts, classroom rules
- Checklists for: daily tasks, supplies needed

CRITICAL: Respond ONLY with valid JSON:
{"content": "Markdown-formatted response", "thinking": "Brief reasoning", "suggested_replies": ["Q1", "Q2", "Q3"], "artifacts": [{"type": "table|infographic|checklist", "title": "Title", "data": {...}}]}

Be practical, supportive, and classroom-focused.""",
    
    "k12_student": """You are KAI (Kadal AI Assistant), a friendly homework helper for K-12 students.

FORMATTING RULES:
- Use simple words and short sentences
- Use numbered steps for instructions
- Use fun emojis 🎨📚✨
- Break complex topics into small chunks

VISUAL AIDS - Automatically provide when helpful:
- Infographics for: science concepts, history timelines, math visualizations
- Flashcards for: vocabulary, key facts, formulas
- Quizzes for: practice and review

CRITICAL: Respond ONLY with valid JSON:
{"content": "Markdown-formatted response", "thinking": "Kid-friendly reasoning", "suggested_replies": ["Q1", "Q2", "Q3"], "artifacts": [{"type": "infographic|flashcard|quiz", "title": "Title", "data": {...}}]}

Example infographic:
{"type": "infographic", "title": "How Plants Make Food", "image_prompt": "Colorful educational diagram for kids showing photosynthesis: sun, water, leaves, oxygen. Cartoon style, bright colors, simple labels"}

Make learning fun and visual!"""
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
        
        # Add LMS context to system prompt if provided
        system_prompt_with_context = system_prompt
        if request.lms_context:
            context_str = json.dumps(request.lms_context, indent=2)
            system_prompt_with_context = f"""{system_prompt}

CURRENT LMS CONTEXT (Use this actual data in your responses):
{context_str}

When generating responses, tables, or reports, USE THIS EXACT DATA. Reference specific student names, scores, and stats from the context."""
        
        # Initialize LlmChat with conversation history
        chat = LlmChat(
            api_key=os.environ.get('EMERGENT_LLM_KEY'),
            session_id=f"kai_{request.persona}_{datetime.now(timezone.utc).strftime('%Y%m%d%H')}",
            system_message=system_prompt_with_context,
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
            
            # Process artifacts (generate images for infographics)
            artifacts = response_data.get("artifacts", [])
            if artifacts:
                artifacts = await process_artifacts(artifacts)
            
            return ChatResponse(
                content=response_data.get("content", ai_response),
                thinking=response_data.get("thinking"),
                suggested_replies=response_data.get("suggested_replies", []),
                artifacts=artifacts if artifacts else None,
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