import nltk
from nltk.corpus import stopwords
from sklearn.feature_extraction.text import TfidfVectorizer

# Ensure stopwords are downloaded
try:
    nltk.data.find('corpora/stopwords')
except LookupError:
    nltk.download('stopwords')

def extract_tfidf(text, top_n=10):
    if not text.strip():
        return []
        
    stop_words = list(stopwords.words('english'))
    # For a single document, TF-IDF is just TF. 
    # We use CountVectorizer to get word frequencies.
    vectorizer = TfidfVectorizer(stop_words=stop_words, use_idf=False, norm=None)
    
    try:
        tfidf_matrix = vectorizer.fit_transform([text])
        feature_names = vectorizer.get_feature_names_out()
        scores = tfidf_matrix.toarray()[0]
        
        # Normalize scores to 0-1 range
        max_score = max(scores) if len(scores) > 0 else 1
        results = [{"word": word, "score": round(float(score / max_score), 4)} 
                   for word, score in zip(feature_names, scores) if score > 0]
        
        # Sort by score descending
        results = sorted(results, key=lambda x: x["score"], reverse=True)
        return results[:top_n]
    except Exception as e:
        print(f"TF-IDF Error: {e}")
        return []
