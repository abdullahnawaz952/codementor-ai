from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from app.services.ai_service import convert_code_language

router = APIRouter()

# Data validation ke liye input model (is baar source aur target language bhi chahiye)
class ConvertRequest(BaseModel):
    code: str
    source_lang: str
    target_lang: str

@router.post("/convert")
def convert_code_endpoint(request: ConvertRequest):
    if not request.code.strip():
        raise HTTPException(status_code=400, detail="Code space khali nahi ho sakti!")
    
    converted_result = convert_code_language(request.code, request.source_lang, request.target_lang)
    return {"converted_result": converted_result}