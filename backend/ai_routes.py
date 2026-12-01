from flask import Blueprint, request, jsonify
from ai_service import generate_summary

ai_bp = Blueprint("ai", __name__)


# -------------------------------
# AI SUMMARIZE NOTES
# -------------------------------
@ai_bp.route("/summarize", methods=["POST"])
def summarize_note():
    try:
        data = request.get_json()

        if not data:
            return jsonify({"error": "No data received"}), 400

        note_content = data.get("content", "")

        if not note_content.strip():
            return jsonify({"error": "Please enter some notes to summarize"}), 400

        summary = generate_summary(note_content)

        return jsonify({
            "success": True,
            "summary": summary
        }), 200

    except Exception as e:
        print("AI Summary Error:", str(e))

        return jsonify({
            "success": False,
            "error": "Unable to generate summary. Please try again."
        }), 500


# -------------------------------
# AI NOTE CREATOR
# -------------------------------
@ai_bp.route("/generate-notes", methods=["POST"])
def generate_notes_route():
    try:
        data = request.get_json()

        if not data:
            return jsonify({
                "success": False,
                "error": "No data received"
            }), 400

        topic = data.get("topic", "").strip()
        style = data.get("style", "detailed")
        difficulty = data.get("difficulty", "intermediate")

        if not topic:
            return jsonify({
                "success": False,
                "error": "Please enter a topic"
            }), 400

        # Import here so the existing app can start
        from ai_service import generate_notes

        result = generate_notes(
            topic=topic,
            style=style,
            difficulty=difficulty
        )

        return jsonify({
            "success": True,
            "title": result.get("title", topic),
            "content": result.get("content", "")
        }), 200

    except Exception as e:
        print("AI Note Generation Error:", str(e))

        return jsonify({
            "success": False,
            "error": str(e)
        }), 500