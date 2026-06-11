from fastapi import FastAPI, HTTPException, UploadFile, File, Form
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
import time
import io
import PyPDF2
from docx import Document

# Import algorithms
from algorithms.tfidf_extractor import extract_tfidf
from algorithms.rake_extractor import extract_rake
from algorithms.textrank_extractor import extract_textrank
from algorithms.yake_extractor import extract_yake
from algorithms.keybert_extractor import extract_keybert

app = FastAPI(title="KeyExtract AI API")

# Enable CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class ExtractRequest(BaseModel):
    text: str
    method: str
    top_n: Optional[int] = 10

class Keyword(BaseModel):
    word: str
    score: float

class ExtractResponse(BaseModel):
    keywords: List[Keyword]
    execution_time: float
    method: str

@app.post("/extract", response_model=ExtractResponse)
async def extract_keywords(request: ExtractRequest):
    start_time = time.time()
    
    method = request.method.lower()
    text = request.text
    top_n = request.top_n
    
    if method == "tfidf":
        keywords = extract_tfidf(text, top_n)
    elif method == "rake":
        keywords = extract_rake(text, top_n)
    elif method == "textrank":
        keywords = extract_textrank(text, top_n)
    elif method == "yake":
        keywords = extract_yake(text, top_n)
    elif method == "keybert":
        keywords = extract_keybert(text, top_n)
    else:
        raise HTTPException(status_code=400, detail="Invalid extraction method")
        
    execution_time = time.time() - start_time
    
    return {
        "keywords": keywords,
        "execution_time": round(execution_time, 4),
        "method": method
    }

@app.post("/compare")
async def compare_algorithms(request: ExtractRequest):
    methods = ["tfidf", "rake", "textrank", "yake", "keybert"]
    results = {}
    
    for method in methods:
        start_time = time.time()
        try:
            if method == "tfidf":
                kw = extract_tfidf(request.text, request.top_n)
            elif method == "rake":
                kw = extract_rake(request.text, request.top_n)
            elif method == "textrank":
                kw = extract_textrank(request.text, request.top_n)
            elif method == "yake":
                kw = extract_yake(request.text, request.top_n)
            elif method == "keybert":
                kw = extract_keybert(request.text, request.top_n)
            
            execution_time = time.time() - start_time
            results[method] = {
                "keywords": kw,
                "execution_time": round(execution_time, 4)
            }
        except Exception as e:
            results[method] = {"error": str(e)}
            
    return results

@app.post("/upload")
async def upload_file(file: UploadFile = File(...)):
    content = ""
    filename = file.filename
    
    if filename.endswith(".txt"):
        content = (await file.read()).decode("utf-8")
    elif filename.endswith(".pdf"):
        pdf_reader = PyPDF2.PdfReader(io.BytesIO(await file.read()))
        for page in pdf_reader.pages:
            content += page.extract_text()
    elif filename.endswith(".docx"):
        doc = Document(io.BytesIO(await file.read()))
        for para in doc.paragraphs:
            content += para.text + "\n"
    else:
        raise HTTPException(status_code=400, detail="Unsupported file format")
        
    return {"text": content}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
