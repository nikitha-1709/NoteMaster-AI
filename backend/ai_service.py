import os
import time
from pathlib import Path
from dotenv import load_dotenv
from google import genai

# Load environment variables
PROJECT_ROOT = Path(__file__).resolve().parent.parent
load_dotenv(PROJECT_ROOT / ".env")

GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")


# ==========================================
# GEMINI CLIENT
# ==========================================
def get_gemini_client():
    if not GEMINI_API_KEY:
        raise ValueError("Gemini API key is missing.")

    return genai.Client(api_key=GEMINI_API_KEY)


# ==========================================
# AI SUMMARIZE NOTES (EXISTING FEATURE)
# ==========================================
def generate_summary(note_content):

    if not GEMINI_API_KEY:
        raise ValueError("Gemini API key is missing.")

    if not note_content or not note_content.strip():
        raise ValueError("Note content cannot be empty.")

    client = get_gemini_client()

    prompt = f"""
    You are NoteMaster AI, an intelligent study assistant.

    Summarize these student notes in simple language.

    Requirements:
    - Use student-friendly language.
    - Include the main concepts.
    - Highlight important information.
    - Use bullet points wherever appropriate.
    - Keep the summary concise and useful for revision.
    - Do not add information that is not in the notes.

    STUDENT NOTES:
    {note_content}
    """

    # Retry if Gemini is temporarily overloaded
    for attempt in range(3):

        try:
            response = client.models.generate_content(
                model="gemini-3.5-flash-lite",
                contents=prompt
            )

            return response.text

        except Exception as e:

            error_message = str(e)

            # Retry only temporary availability errors
            if "503" in error_message or "UNAVAILABLE" in error_message:

                if attempt < 2:
                    wait_time = 2 ** (attempt + 1)
                    print(f"Gemini busy. Retrying in {wait_time} seconds...")
                    time.sleep(wait_time)
                    continue

            raise e


# ==========================================
# AI NOTE CREATOR (NEW FEATURE)
# ==========================================
def generate_notes(topic, style="detailed", difficulty="intermediate"):

    if not GEMINI_API_KEY:
        raise ValueError("Gemini API key is missing.")

    if not topic or not topic.strip():
        raise ValueError("Topic cannot be empty.")

    client = get_gemini_client()

    # Convert style into clear instructions
    style_instructions = {
        "concise": "Create short and concise notes containing only the most important concepts.",
        "detailed": "Create detailed and well-explained notes with examples where useful.",
        "bullet points": "Organize the notes mainly using clear bullet points.",
        "bullet-points": "Organize the notes mainly using clear bullet points.",
        "bullets": "Organize the notes mainly using clear bullet points.",
        "exam-focused": "Create exam-focused notes including important definitions, key points, and likely exam concepts.",
        "exam focused": "Create exam-focused notes including important definitions, key points, and likely exam concepts."
    }

    selected_style = style_instructions.get(
        style.lower(),
        style_instructions["detailed"]
    )

    # Difficulty instructions
    difficulty_instructions = {
        "basic": "Explain using beginner-friendly language and simple examples.",
        "intermediate": "Explain at a college-student level with useful detail.",
        "advanced": "Provide deeper explanations, technical concepts, and advanced terminology where appropriate."
    }

    selected_difficulty = difficulty_instructions.get(
        difficulty.lower(),
        difficulty_instructions["intermediate"]
    )

    prompt = f"""
You are NoteMaster AI, an intelligent study notes generator.

Generate organized educational notes about this topic:

TOPIC: {topic}

NOTE STYLE:
{selected_style}

DIFFICULTY:
{selected_difficulty}

Requirements:
- Generate useful, accurate educational notes.
- Use clear headings and subheadings.
- Include definitions of important terms.
- Include examples wherever useful.
- Use bullet points and numbered lists where appropriate.
- Keep the content organized and easy to study.
- Follow the requested note style and difficulty.
- Do not include unnecessary introductions or greetings.
- Do not generate a quiz or flashcards.
- Return the notes in plain text with Markdown formatting.

Return the response in this exact structure:

TITLE: [A suitable note title]

CONTENT:
[The complete notes here]
"""

    # Retry temporarily unavailable Gemini requests
    for attempt in range(3):

        try:
            response = client.models.generate_content(
                model="gemini-3.5-flash-lite",
                contents=prompt
            )

            generated_text = response.text.strip()

            # Extract title and note content
            if "CONTENT:" in generated_text:

                parts = generated_text.split("CONTENT:", 1)
                title_part = parts[0].strip()
                note_content = parts[1].strip()

                # Remove TITLE: label
                title = title_part.replace("TITLE:", "").strip()

            else:
                # Fallback if Gemini does not follow the format
                title = topic.strip()
                note_content = generated_text

            return {
                "title": title or topic.strip(),
                "content": note_content
            }

        except Exception as e:

            error_message = str(e)

            if "503" in error_message or "UNAVAILABLE" in error_message:

                if attempt < 2:
                    wait_time = 2 ** (attempt + 1)
                    print(f"Gemini busy. Retrying in {wait_time} seconds...")
                    time.sleep(wait_time)
                    continue

            raise e