from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from app.services.ai_service import get_code_explanation

router = APIRouter()

# Data validation ke liye model
class CodeRequest(BaseModel):
    code: str

# POST endpoint jo user ka code receive karega
@router.post("/explain")
def explain_code_endpoint(request: CodeRequest):
    if not request.code.strip():
        raise HTTPException(status_code=400, detail="Code space khali nahi ho sakti!")
    
    # AI service ko call kiya
    explanation = get_code_explanation(request.code)
    return {"explanation": explanation}