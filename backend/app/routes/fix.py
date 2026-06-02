from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from app.services.ai_service import find_and_fix_bugs

router = APIRouter()

class BugRequest(BaseModel):
    code: str

@router.post("/fix")
def fix_code_endpoint(request: BugRequest):
    if not request.code.strip():
        raise HTTPException(status_code=400, detail="Code space khali nahi ho sakti!")
    
    fixed_result = find_and_fix_bugs(request.code)
    return {"fixed_result": fixed_result}