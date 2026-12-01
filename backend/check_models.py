import os
from pathlib import Path
from dotenv import load_dotenv
from google import genai

# Load API key from project .env
project_root = Path(__file__).resolve().parent.parent
load_dotenv(project_root / ".env")

api_key = os.getenv("GEMINI_API_KEY")

if not api_key:
    print("Gemini API key not found!")
else:
    client = genai.Client(api_key=api_key)

    print("\nAvailable Gemini models:\n")

    for model in client.models.list():
        print("Model:", model.name)
        print("Supported actions:", getattr(model, "supported_actions", None))
        print("-" * 40)