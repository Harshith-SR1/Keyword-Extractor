from sentence_transformers import SentenceTransformer
from sklearn.metrics.pairwise import cosine_similarity
from sklearn.feature_extraction.text import CountVectorizer
import numpy as np

# Cache model
model = None

def get_model():
    global model
    if model is None:
        # Using a lightweight model for speed
        model = SentenceTransformer('distilbert-base-nli-mean-tokens')
    return model

def extract_keybert(text, top_n=10):
    if not text.strip():
        return []
        
    try:
        n_gram_range = (1, 2)
        stop_words = "english"
        
        # Extract candidate words/phrases
        count = CountVectorizer(ngram_range=n_gram_range, stop_words=stop_words).fit([text])
        candidates = count.get_feature_names_out()
        
        if len(candidates) == 0:
            return []
            
        bert_model = get_model()
        doc_embedding = bert_model.encode([text])
        candidate_embeddings = bert_model.encode(candidates)
        
        # Calculate cosine similarity
        distances = cosine_similarity(doc_embedding, candidate_embeddings)
        keywords = [candidates[index] for index in distances.argsort()[0][-top_n:]]
        scores = [distances[0][index] for index in distances.argsort()[0][-top_n:]]
        
        results = [{"word": word, "score": round(float(score), 4)} 
                   for word, score in zip(keywords, scores)]
                   
        # Sort by score descending
        results = sorted(results, key=lambda x: x["score"], reverse=True)
        return results
    except Exception as e:
        print(f"KeyBERT Error: {e}")
        return []
