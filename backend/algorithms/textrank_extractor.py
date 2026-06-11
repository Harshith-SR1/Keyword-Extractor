import networkx as nx
import nltk
from nltk.tokenize import word_tokenize
from nltk.corpus import stopwords
import string

# Ensure requirements
try:
    nltk.data.find('tokenizers/punkt')
    nltk.data.find('corpora/stopwords')
except LookupError:
    nltk.download('punkt')
    nltk.download('stopwords')

def extract_textrank(text, top_n=10):
    if not text.strip():
        return []
        
    # Tokenize and clean
    stop_words = set(stopwords.words('english'))
    words = word_tokenize(text.lower())
    words = [w for w in words if w not in stop_words and w not in string.punctuation and w.isalnum()]
    
    if not words:
        return []
        
    # Build graph
    graph = nx.Graph()
    window_size = 4
    
    for i, word in enumerate(words):
        for j in range(i + 1, min(i + window_size, len(words))):
            next_word = words[j]
            if word != next_word:
                if graph.has_edge(word, next_word):
                    graph[word][next_word]['weight'] += 1
                else:
                    graph.add_edge(word, next_word, weight=1)
                    
    # Calculate PageRank
    try:
        if not graph.nodes():
            return []
        scores = nx.pagerank(graph, weight='weight')
        
        ranked_words = sorted(scores.items(), key=lambda x: x[1], reverse=True)
        
        results = [{"word": word, "score": round(float(score), 4)} 
                   for word, score in ranked_words]
                   
        return results[:top_n]
    except Exception as e:
        print(f"TextRank Error: {e}")
        return []
