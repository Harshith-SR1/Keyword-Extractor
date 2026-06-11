import yake

def extract_yake(text, top_n=10):
    if not text.strip():
        return []
        
    # YAKE parameters
    language = "en"
    max_ngram_size = 3
    deduplication_threshold = 0.9
    windowSize = 1
    
    kw_extractor = yake.KeywordExtractor(
        lan=language, 
        n=max_ngram_size, 
        dedupLim=deduplication_threshold, 
        windowsSize=windowSize, 
        top=top_n
    )
    
    keywords = kw_extractor.extract_keywords(text)
    
    # YAKE scores are lower for better keywords, so we invert or just return
    # Let's normalize it a bit for the UI consistency (0-1 where 1 is best)
    # Actually, let's keep original scores but note they are YAKE scores
    results = [{"word": word, "score": round(float(score), 4)} 
               for word, score in keywords]
               
    return results
