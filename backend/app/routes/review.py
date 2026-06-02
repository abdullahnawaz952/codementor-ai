from fastapi import APIRouter, HTTPException, Form
import os
from groq import Groq
import json
import re

router = APIRouter()

client = Groq(api_key=os.environ.get("GROQ_API_KEY"))

@router.post("/review")
async def review_code(code: str = Form(...), language: str = Form("python")):
    """User ke code ka professional review karne aur 0-100 score dene ka endpoint"""
    if not code.strip():
        raise HTTPException(status_code=400, detail="Review ke liye code hona zaroori hai!")

    # Multi-line safely handle karne ke liye triple quotes use kiye hain
    system_prompt = """You are an expert Senior Code Reviewer. Your job is to review the provided code and output a strict JSON object.
Do NOT include any markdown formatting wrappers like ```json ... 
``` or any conversational text. Just raw JSON.

The JSON must have exactly these keys:
{
  "code_quality": "Short feedback about readability and naming format.",
  "security": "Short feedback about hardcoded credentials or vulnerabilities.",
  "performance": "Short feedback about efficiency and loops.",
  "best_practices": "Short feedback about DRY and SOLID principles.",
  "score": 85,
  "grade": "A"
}
Make sure the text explanations are friendly English mixed with Roman Urdu so it is very clear."""

    try:
        completion = client.chat.completions.create(
            model="llama-3.1-8b-instant",
            messages=[
                {"role": "system", "content": system_prompt},
                {"role": "user", "content": f"Language: {language}\nCode:\n{code}"}
            ],
            temperature=0.3,
            max_tokens=1500
        )

        response_text = completion.choices[0].message.content.strip()
        
        # Clean potential markdown block formatting if AI includes it
        response_text = re.sub(r"^```json\s*|\s*```$", "", response_text, flags=re.MULTILINE).strip()

        # Parse output to ensure it's correct JSON
        review_data = json.loads(response_text)
        return review_data

    except json.JSONDecodeError:
        raise HTTPException(status_code=500, detail="AI ne structured JSON output nahi diya. Dubara try karein.")
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Review pipeline mein error: {str(e)}")