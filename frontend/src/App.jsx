import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import TextInput from './components/TextInput';
import KeywordBoard from './components/KeywordBoard';
import FileUploader from './components/FileUploader';
import WordCloud from './components/WordCloud';
import { extractKeywords, compareAlgorithms } from './services/api';
import { motion, AnimatePresence } from 'framer-motion';
import { Layers, Zap, Clock, TrendingUp } from 'lucide-react';

function App() {
  const [text, setText] = useState('');
  const [method, setMethod] = useState('tfidf');
  const [isLoading, setIsLoading] = useState(false);
  const [results, setResults] = useState(null);
  const [compareResults, setCompareResults] = useState(null);
  const [darkMode, setDarkMode] = useState(true);
  const [view, setView] = useState('single'); // 'single' | 'compare'

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const handleExtract = async () => {
    if (!text.trim()) return;
    setIsLoading(true);
    try {
      if (view === 'compare') {
        const data = await compareAlgorithms(text);
        setCompareResults(data);
        // Set results to the current selected method from comparison
        if (data[method]) {
            setResults(data[method]);
        }
      } else {
        const data = await extractKeywords(text, method);
        setResults(data);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const methods = [
    { id: 'tfidf', name: 'TF-IDF', desc: 'Statistical importance' },
    { id: 'rake', name: 'RAKE', desc: 'Rapid Automatic Extraction' },
    { id: 'textrank', name: 'TextRank', desc: 'Graph-based ranking' },
    { id: 'yake', name: 'YAKE', desc: 'Unsupervised scoring' },
    { id: 'keybert', name: 'KeyBERT', desc: 'Transformer-based' },
  ];

  return (
    <div className={`min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-300`}>
      <Navbar darkMode={darkMode} toggleDarkMode={() => setDarkMode(!darkMode)} />
      
      <main className="max-w-[1600px] mx-auto p-6 lg:p-10 space-y-8">
        {/* Header Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: 'Total Words', value: text.split(/\s+/).filter(Boolean).length, icon: Layers, color: 'text-indigo-500', bg: 'bg-indigo-50/50 dark:bg-indigo-900/20' },
            { label: 'Keywords', value: results?.keywords?.length || 0, icon: TrendingUp, color: 'text-emerald-500', bg: 'bg-emerald-50/50 dark:bg-emerald-900/20' },
            { label: 'Avg Confidence', value: results ? (results.keywords.reduce((a, b) => a + b.score, 0) / results.keywords.length).toFixed(3) : '0.000', icon: Zap, color: 'text-fuchsia-500', bg: 'bg-fuchsia-50/50 dark:bg-fuchsia-900/20' },
            { label: 'Execution', value: results ? `${results.execution_time}s` : '0ms', icon: Clock, color: 'text-purple-500', bg: 'bg-purple-50/50 dark:bg-purple-900/20' },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1, type: 'spring', stiffness: 200 }}
              className="glass p-6 rounded-[2rem] border-brand-500/5 group hover:border-brand-500/20 hover:shadow-2xl hover:shadow-brand-500/5 transition-all duration-300"
            >
              <div className="flex items-center gap-4">
                <div className={`p-4 rounded-2xl ${stat.bg} ${stat.color} transition-transform group-hover:scale-110 duration-300`}>
                  <stat.icon className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-text-secondary uppercase tracking-[0.1em] opacity-60">{stat.label}</p>
                  <p className="text-2xl font-black font-display tracking-tight">{stat.value}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column - Input */}
          <div className="lg:col-span-5 space-y-6">
            <div className="glass p-8 rounded-[2rem] shadow-xl space-y-6">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex-1">
                  <label className="text-xs font-bold text-text-secondary uppercase mb-2 block px-1">Algorithm</label>
                  <select 
                    value={method}
                    onChange={(e) => setMethod(e.target.value)}
                    className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-brand-500 transition-all font-medium"
                  >
                    {methods.map(m => (
                      <option key={m.id} value={m.id}>{m.name}</option>
                    ))}
                  </select>
                </div>
                <div className="w-full sm:w-auto">
                   <label className="text-xs font-bold text-text-secondary uppercase mb-2 block px-1">Mode</label>
                   <div className="flex p-1 bg-slate-100 dark:bg-slate-900 rounded-xl">
                      <button 
                        onClick={() => setView('single')}
                        className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${view === 'single' ? 'bg-white dark:bg-slate-800 shadow-sm text-brand-500' : 'text-text-secondary'}`}
                      >Single</button>
                      <button 
                        onClick={() => setView('compare')}
                        className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${view === 'compare' ? 'bg-white dark:bg-slate-800 shadow-sm text-brand-500' : 'text-text-secondary'}`}
                      >Compare</button>
                   </div>
                </div>
              </div>

              <TextInput 
                text={text} 
                setText={setText} 
                onExtract={handleExtract} 
                isLoading={isLoading} 
              />
              
              <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
                <FileUploader onUploadSuccess={(t) => setText(t)} />
              </div>
            </div>
          </div>

          {/* Right Column - Results */}
          <div className="lg:col-span-7 space-y-6">
            <AnimatePresence mode="wait">
              {results || compareResults ? (
                <motion.div
                  key={view + method}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="glass p-8 rounded-[2rem] shadow-xl h-full flex flex-col gap-8"
                >
                  {view === 'single' && results ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 flex-1">
                      <KeywordBoard 
                        keywords={results.keywords} 
                        executionTime={results.execution_time} 
                        method={results.method}
                      />
                      <div className="flex flex-col gap-6">
                         <div className="flex items-center gap-2 text-brand-500">
                          <Zap className="w-5 h-5" />
                          <h2 className="font-semibold text-lg">Visual Graph</h2>
                        </div>
                        <WordCloud keywords={results.keywords} />
                      </div>
                    </div>
                  ) : view === 'compare' && compareResults ? (
                    <div className="flex-1 overflow-x-auto custom-scrollbar">
                      <div className="flex gap-6 min-w-max pb-4">
                        {methods.map(m => compareResults && compareResults[m.id] && (
                          <div key={m.id} className="w-[300px] flex flex-col gap-4">
                            <div className="p-4 rounded-2xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                                <h3 className="font-bold text-brand-500">{m.name}</h3>
                                <p className="text-[10px] text-text-secondary uppercase">{compareResults[m.id].execution_time}s execution</p>
                            </div>
                            <div className="space-y-2">
                                {compareResults[m.id].keywords.slice(0, 8).map((kw, i) => (
                                    <div key={kw.word} className="flex justify-between items-center p-2 text-sm bg-white dark:bg-slate-800/50 rounded-lg">
                                        <span className="truncate max-w-[150px] font-medium uppercase tracking-tight">{kw.word}</span>
                                        <span className="text-brand-400 font-mono text-xs">{kw.score.toFixed(3)}</span>
                                    </div>
                                ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div className="flex items-center justify-center flex-1 text-text-secondary">
                        Switch mode or extract to see results
                    </div>
                  )}
                </motion.div>
              ) : (
                <div className="glass p-8 rounded-[2rem] shadow-xl h-full flex flex-col items-center justify-center text-center gap-6 border-dashed border-2 border-brand-500/10">
                    <div className="p-8 rounded-full bg-brand-50/50 dark:bg-brand-900/10 text-brand-500 animate-subtle-float">
                        <Layers className="w-16 h-16" />
                    </div>
                    <div className="space-y-2">
                        <h3 className="text-2xl font-bold font-display">Ready for Analysis</h3>
                        <p className="text-text-secondary max-w-sm mx-auto">Upload a document or paste your text to unlock deep semantic insights with our AI-powered NLP engine.</p>
                    </div>
                </div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
