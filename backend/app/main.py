from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routes import explain, fix, convert, review, rag

app = FastAPI(title="CodeMentor AI Backend")

# CORS Middleware (Ab bilkul sahi syntax ke sath fixed hai)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# All Routes / Endpoints
app.include_router(explain.router, prefix="/api", tags=["Explain"])
app.include_router(fix.router, prefix="/api", tags=["Fix"])
app.include_router(convert.router, prefix="/api", tags=["Convert"])
app.include_router(review.router, prefix="/api", tags=["Review"])
app.include_router(rag.router, prefix="/api", tags=["RAG"])

@app.get("/")
def home():
    return {"message": "CodeMentor AI Backend is running smoothly with RAG!"}