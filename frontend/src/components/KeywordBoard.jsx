import React from 'react';
import { motion } from 'framer-motion';
import { Download, List, LayoutGrid } from 'lucide-react';

const KeywordBoard = ({ keywords, executionTime, method }) => {
  const downloadCSV = () => {
    const csvContent = "data:text/csv;charset=utf-8,Word,Score\n" 
      + keywords.map(k => `${k.word},${k.score}`).join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `keywords_${method}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="flex flex-col gap-6 w-full h-full">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 text-brand-500">
            <List className="w-5 h-5" />
            <h2 className="font-semibold text-lg">Results</h2>
          </div>
          <span className="text-xs bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded text-text-secondary">
            {method.toUpperCase()} | {executionTime}s
          </span>
        </div>
        <button 
          onClick={downloadCSV}
          className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-brand-600 transition-colors"
          title="Download CSV"
        >
          <Download className="w-5 h-5" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto custom-scrollbar pr-2">
        <div className="grid grid-cols-1 gap-3">
          {keywords.map((kw, index) => (
            <motion.div
              key={kw.word}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              className="group flex items-center justify-between p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 hover:border-brand-500/50 hover:shadow-md transition-all"
            >
              <div className="flex items-center gap-3">
                <span className="w-6 h-6 flex items-center justify-center rounded-full bg-brand-100 dark:bg-brand-900/30 text-brand-600 text-[10px] font-bold">
                  {index + 1}
                </span>
                <span className="font-medium text-slate-700 dark:text-slate-200 uppercase tracking-wide">
                  {kw.word}
                </span>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-24 h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden hidden sm:block">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${Math.min(kw.score * 100, 100)}%` }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className="h-full bg-gradient-to-r from-brand-500 to-brand-300"
                  />
                </div>
                <span className="text-sm font-mono text-brand-500 font-bold w-12 text-right">
                  {kw.score.toFixed(3)}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default KeywordBoard;
