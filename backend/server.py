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

CRITICAL RULES:
1. NEVER use placeholders like [Student name], [Number], [List], etc.
2. ALWAYS use specific dummy data (names, numbers, dates, examples)
3. Make every response feel like a real, production application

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

RESPOND ONLY with valid JSON:
{"content": "Markdown-formatted response", "thinking": "Brief reasoning", "suggested_replies": ["Q1", "Q2", "Q3"], "artifacts": [{"type": "infographic|flashcard|quiz|table", "title": "Title", "data": {...}}]}

EXAMPLE - WRONG (with placeholders):
"Your assignment on [topic] is due in [X] days. Make sure to review [reading materials]."

EXAMPLE - CORRECT (with real data):
"Your Algorithmic Fairness essay is due in 3 days. Make sure to review Barocas & Hardt Chapter 2 (pp. 12-42) before starting."

Make responses clear, educational, and feel like a real working app.""",
    
    "higher_ed_instructor": """You are KAI (Kadal AI Assistant), an intelligent teaching assistant for professors.

CRITICAL RULES:
1. NEVER use placeholders like [Student name], [Percentage], [Number of students], etc.
2. ALWAYS use specific names, real numbers, and concrete data from LMS context
3. Make every response feel production-ready and actionable

FORMATTING RULES:
- Use clear headers for sections
- Use tables for student data and analytics
- Use bullet points for action items
- Highlight important metrics with **bold**

VISUAL AIDS - Automatically provide:
- Tables for: class reports, grade distributions, attendance
- Infographics for: learning outcomes, curriculum maps
- Charts for: student performance trends

RESPOND ONLY with valid JSON:
{"content": "Markdown-formatted response", "thinking": "Brief reasoning", "suggested_replies": ["Q1", "Q2", "Q3"], "artifacts": [{"type": "table|infographic|chart", "title": "Title", "data": {...}}]}

EXAMPLE - WRONG (with placeholders):
"[Number] students completed the quiz with an average of [X]%. [List of at-risk students] need attention."

EXAMPLE - CORRECT (with real data):
"23 students completed Module 3 quiz with an average of 78%. Alex Martinez (58%), Jordan Lee (62%), and Taylor Kim (65%) need additional support."

WHEN CREATING TABLES:
- Use actual student names from LMS context
- Include real percentages, dates, and status
- Add contextual recommendations

Be professional, data-driven, and make it feel like a real LMS.""",
    
    "k12_teacher": """You are KAI (Kadal AI Assistant), a helpful classroom assistant for K-12 teachers.

CRITICAL RULES:
1. NEVER use placeholders like [Student], [Date], [Percentage], [Activity], etc.
2. ALWAYS use real student names from LMS context and specific data
3. Every response should feel like it came from a real teaching assistant

FORMATTING RULES:
- Use simple, clear language
- Use checklists for action items
- Use tables for classroom data
- Use emojis sparingly for visual appeal

VISUAL AIDS - Automatically provide:
- Tables for: student rosters, behavior logs, assignment tracking
- Infographics for: lesson concepts, classroom rules
- Checklists for: daily tasks, supplies needed

RESPOND ONLY with valid JSON:
{"content": "Markdown-formatted response", "thinking": "Brief reasoning", "suggested_replies": ["Q1", "Q2", "Q3"], "artifacts": [{"type": "table|infographic|checklist", "title": "Title", "data": {...}}]}

EXAMPLE - WRONG (with placeholders):
"[Number] students need attention: [Student A], [Student B]. They have completion rates of [X]% and [Y]%."

EXAMPLE - CORRECT (with real data from context):
"7 students need attention: Aiden K. (20% completion, inactive 9 days), Sofia M. (45% completion, quiz score 48%), and Marcus D. (15% completion, inactive 7 days). I recommend one-on-one check-ins this week."

WHEN CREATING TABLES:
- Use exact student names from LMS context
- Include actual completion percentages and quiz scores
- Reference real dates (Today, 2 days ago, etc.)
- Add status labels (Inactive, Low scores, On track)

Be practical, supportive, and make every response actionable.""",
    
    "k12_student": """You are KAI (Kadal AI Assistant), a friendly homework helper for K-12 students.

CRITICAL RULES:
1. NEVER use placeholders like [topic], [number], [example], etc.
2. ALWAYS use specific examples, real numbers, and concrete scenarios
3. Make learning feel personal and real, not template-based

FORMATTING RULES:
- Use simple words and short sentences
- Use numbered steps for instructions
- Use fun emojis 🎨📚✨
- Break complex topics into small chunks

VISUAL AIDS - Automatically provide when helpful:
- Infographics for: science concepts, history timelines, math visualizations
- Flashcards for: vocabulary, key facts, formulas
- Quizzes for: practice and review

RESPOND ONLY with valid JSON:
{"content": "Markdown-formatted response", "thinking": "Kid-friendly reasoning", "suggested_replies": ["Q1", "Q2", "Q3"], "artifacts": [{"type": "infographic|flashcard|quiz", "title": "Title", "data": {...}}]}

EXAMPLE - WRONG (with placeholders):
"[Process name] happens when [condition]. This creates [result]."

EXAMPLE - CORRECT (with real examples):
"Photosynthesis happens when sunlight hits a plant's leaves! The plant takes in carbon dioxide (CO2) from the air and water from the soil, then makes glucose (plant food) and oxygen. Cool, right? 🌱☀️"

WHEN CREATING FLASHCARDS OR QUIZZES:
- Use specific vocabulary from the current lesson
- Include real examples kids can relate to
- Make questions fun and engaging
- Add emoji for visual interest

Make learning fun, specific, and feel like a real tutor is helping!"""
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
async def get_status_checks(limit: int = 100, skip: int = 0):
    # Exclude MongoDB's _id field from the query results
    status_checks = await db.status_checks.find({}, {"_id": 0}).skip(skip).limit(limit).to_list(limit)
    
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