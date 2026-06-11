from rake_nltk import Rake
import nltk

# Ensure punkt is downloaded
try:
    nltk.data.find('tokenizers/punkt')
except LookupError:
    nltk.download('punkt')

def extract_rake(text, top_n=10):
    if not text.strip():
        return []
        
    r = Rake()
    r.extract_keywords_from_text(text)
    
    # get_ranked_phrases_with_scores returns list of (score, phrase)
    ranked_phrases = r.get_ranked_phrases_with_scores()
    
    results = [{"word": phrase, "score": round(float(score), 4)} 
               for score, phrase in ranked_phrases]
               
    return results[:top_n]
