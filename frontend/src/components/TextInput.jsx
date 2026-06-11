import React from 'react';
import { FileText, X } from 'lucide-react';

const TextInput = ({ text, setText, onExtract, isLoading }) => {
  return (
    <div className="flex flex-col gap-4 w-full h-full">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-brand-500">
          <FileText className="w-5 h-5" />
          <h2 className="font-semibold text-lg">Input Text</h2>
        </div>
        <button 
          onClick={() => setText('')}
          className="text-sm text-text-secondary hover:text-red-500 transition-colors flex items-center gap-1"
        >
          <X className="w-4 h-4" /> Clear
        </button>
      </div>
      
      <div className="relative flex-1 group">
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Paste your text here or upload a file..."
          className="w-full h-full min-h-[400px] p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none transition-all resize-none text-lg custom-scrollbar shadow-inner"
        />
        <div className="absolute bottom-4 right-4 text-xs text-text-secondary">
          {text.length} characters | {text.split(/\s+/).filter(Boolean).length} words
        </div>
      </div>
      
      <button
        onClick={onExtract}
        disabled={isLoading || !text.trim()}
        className={`w-full py-4 rounded-xl font-bold text-white shadow-xl shadow-brand-500/20 transition-all duration-300 transform hover:scale-[1.02] flex items-center justify-center gap-2 ${
          isLoading || !text.trim()
            ? 'bg-slate-400 cursor-not-allowed'
            : 'btn-gradient'
        }`}
      >
        {isLoading ? (
          <>
            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            Analyzing Text...
          </>
        ) : (
          'Extract Keywords'
        )}
      </button>
    </div>
  );
};

export default TextInput;
