from fastapi import APIRouter, HTTPException, UploadFile, File, Form
import os
from typing import List
from groq import Groq
from pinecone import Pinecone
from langchain_huggingface import HuggingFaceEmbeddings
from langchain_pinecone import PineconeVectorStore
from langchain_core.documents import Document
from langchain_text_splitters import RecursiveCharacterTextSplitter  # <--- Chunking ke liye import kiya

router = APIRouter()

client = Groq(api_key=os.environ.get("GROQ_API_KEY"))
pc = Pinecone(api_key=os.environ.get("PINECONE_API_KEY"))
index_name = os.environ.get("PINECONE_INDEX_NAME", "codementor-index")

embeddings = HuggingFaceEmbeddings(model_name="all-MiniLM-L6-v2")

# Badi files ko chote pieces mein torne ka tool (1000 characters ka ek chunk)
text_splitter = RecursiveCharacterTextSplitter(chunk_size=1000, chunk_overlap=200)

@router.post("/rag/upload")
async def upload_codebase(files: List[UploadFile] = File(...)):
    """User ki upload ki hui code files ko chunks mein tor kar Pinecone database mein load karne ka endpoint"""
    if not files:
        raise HTTPException(status_code=400, detail="Koi file upload nahi ki gayi!")
    
    all_chunks = []
    try:
        for file in files:
            content = await file.read()
            text_content = content.decode("utf-8", errors="ignore")
            
            if not text_content.strip():
                continue
                
            # Badi file ko chote chunks mein split karna taake Pinecone limit exceed na ho
            chunks = text_splitter.split_text(text_content)
            
            for chunk in chunks:
                doc = Document(
                    page_content=chunk,
                    metadata={"filename": file.filename}
                )
                all_chunks.append(doc)
            
        if not all_chunks:
            return {"message": "Khaali files ignore kar di gayiin."}
            
        # Ab chote chunks ko secure tareeqe se Pinecone mein store kar rahe hain
        PineconeVectorStore.from_documents(
            documents=all_chunks,
            embedding=embeddings,
            index_name=index_name
        )
        
        return {"message": f"Kamyabi! Total {len(all_chunks)} chunks aapke database mein load ho chuke hain! 🎉"}
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Database upload mein error: {str(e)}")

@router.post("/rag/chat")
async def chat_with_codebase(question: str = Form(...)):
    """Database se relevant code chunks dhoond kar user ke sawal ka jawab dene ka endpoint"""
    if not question.strip():
        raise HTTPException(status_code=400, detail="Sawaal khaali nahi ho sakta!")
        
    try:
        vector_store = PineconeVectorStore(index_name=index_name, embedding=embeddings)
        
        # Sawaal se milte julte top 4 chunks uthana
        relevant_docs = vector_store.similarity_search(question, k=4)
        
        context_code = ""
        for doc in relevant_docs:
            context_code += f"\n--- File: {doc.metadata.get('filename', 'Unknown')} ---\n{doc.page_content}\n"
            
        if not context_code.strip():
            context_code = "Database mein abhi tak koi code file nahi mili ya match nahi hui."

        system_prompt = (
            "You are an expert AI Software Architect. Your job is to answer the user's questions "
            "strictly based on the provided codebase context below. Do NOT make up things outside the context.\n\n"
            f"--- PROVIDED CODEBASE CONTEXT ---\n{context_code}\n\n"
            "Provide a highly detailed technical answer in Markdown format. Use code blocks, file names, "
            "and bullet points. Explain clearly in professional English mixed with friendly Roman Urdu "
            "descriptions so it is super easy to understand."
        )

        completion = client.chat.completions.create(
            model="llama-3.1-8b-instant",
            messages=[
                {"role": "system", "content": system_prompt},
                {"role": "user", "content": question}
            ],
            temperature=0.2,
            max_tokens=2048
        )
        
        answer = completion.choices[0].message.content
        return {"answer": answer}
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Chat pipeline error: {str(e)}")