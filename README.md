# KeyExtract AI 🚀

KeyExtract AI is a premium, full-stack keyword extraction dashboard that leverages multiple state-of-the-art NLP algorithms to identify the most relevant terms in any text.

## ✨ Features

- **Multi-Algorithm Support**: Extract using TF-IDF, RAKE, TextRank, YAKE, and KeyBERT.
- **Side-by-Side Comparison**: Compare algorithm performance and results instantly.
- **Interactive Visualization**: Dynamic tag cloud and score distributions.
- **File Support**: Upload `.txt`, `.pdf`, or `.docx` files for analysis.
- **Modern Dashboard**: Dark/Light mode, glassmorphism UI, and smooth animations.
- **Export**: Download results as CSV.

## 🛠️ Tech Stack

- **Frontend**: React.js, Tailwind CSS, Framer Motion, Lucide Icons.
- **Backend**: Python, FastAPI.
- **NLP Engine**: scikit-learn, rake-nltk, networkx, yake, sentence-transformers (KeyBERT).

## 🚀 Getting Started

### Prerequisites

- Node.js (v16+)
- Python (3.9+)

### Installation

1. **Backend Setup**:
   ```bash
   cd backend
   python -m venv venv
   source venv/bin/activate  # On Windows: .\venv\Scripts\activate
   pip install -r requirements.txt
   python main.py
   ```

2. **Frontend Setup**:
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

## 🧠 Supported Algorithms

1. **TF-IDF**: Statistical method identifying unique words relative to input.
2. **RAKE**: Rapid Automatic Keyword Extraction based on co-occurrences.
3. **TextRank**: Graph-based ranking inspired by Google's PageRank.
4. **YAKE**: Unsupervised approach focusing on statistical features.
5. **KeyBERT**: Deep learning approach using BERT embeddings for semantic relevance.

## 🎨 UI Preview

The application features a sleek, dashboard-style interface with a focus on usability and aesthetics.

---
Built with ❤️ by Antigravity
