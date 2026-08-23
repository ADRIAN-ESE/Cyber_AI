import os

from dotenv import load_dotenv
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from backend.ai.engine import CyberAIEngine


# Load environment variables
load_dotenv()


# Create FastAPI application
app = FastAPI(
    title="CyberAI",
    description="AI-powered Cybersecurity Assistant",
    version="1.1.0"
)


# Allow frontend communication
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Initialize AI engine
ai_engine = CyberAIEngine()


# Temporary conversation storage
# This will later be replaced with SQLite.
conversations = {}


# --------------------------------------------------
# HOME / HEALTH CHECK
# --------------------------------------------------

@app.get("/")
def home():

    return {
        "status": "online",
        "message": "CyberAI backend is running",
        "version": "1.1.0"
    }


# --------------------------------------------------
# CHAT ENDPOINT
# --------------------------------------------------

@app.post("/api/chat")
def chat(message: dict):

    # Get session ID
    session_id = message.get(
        "session_id",
        "default"
    )

    # Get user's message
    user_message = message.get(
        "message",
        ""
    ).strip()


    # Validate message
    if not user_message:

        return {
            "response": "Please enter a cybersecurity question."
        }


    # Create conversation if it doesn't exist
    if session_id not in conversations:

        conversations[session_id] = []


    # Retrieve conversation history
    history = conversations[session_id]


    try:

        # Send message + history to AI
        response = ai_engine.ask(
            user_message,
            history
        )


        # Save user's message
        history.append({
            "role": "user",
            "content": user_message
        })


        # Save AI response
        history.append({
            "role": "assistant",
            "content": response
        })


        # Return response
        return {
            "response": response,
            "session_id": session_id
        }


    except Exception as error:

        # Display error in PyCharm terminal
        print(
            f"AI ERROR: {error}"
        )


        # Send safe error to frontend
        return {
            "response":
                "⚠️ CyberAI encountered an error "
                "while processing your request."
        }


# --------------------------------------------------
# CLEAR CONVERSATION
# --------------------------------------------------

@app.delete("/api/chat/{session_id}")
def clear_conversation(session_id: str):

    if session_id in conversations:

        del conversations[session_id]

    return {
        "status": "success",
        "message": "Conversation cleared."
    }