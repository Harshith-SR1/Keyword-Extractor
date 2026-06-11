import React from 'react';
import { motion } from 'framer-motion';

const WordCloud = ({ keywords }) => {
  if (!keywords || keywords.length === 0) return null;

  // Max score for normalization
  const maxScore = Math.max(...keywords.map(k => k.score));
  const minScore = Math.min(...keywords.map(k => k.score));

  return (
    <div className="flex flex-wrap items-center justify-center gap-4 p-8 bg-slate-50 dark:bg-slate-900/50 rounded-3xl min-h-[300px]">
      {keywords.map((kw, index) => {
        // Calculate size based on score (between 1rem and 3rem)
        const size = maxScore === minScore 
          ? 1.5 
          : 1 + ((kw.score - minScore) / (maxScore - minScore)) * 2;
          
        return (
          <motion.span
            key={kw.word}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ 
              delay: index * 0.03,
              type: "spring",
              stiffness: 100
            }}
            whileHover={{ 
              scale: 1.1, 
              color: "#0ea5e9",
              textShadow: "0 0 8px rgba(14, 165, 233, 0.3)"
            }}
            style={{ 
              fontSize: `${size}rem`,
              fontWeight: size > 2 ? 'bold' : '500'
            }}
            className="cursor-default transition-colors text-slate-700 dark:text-slate-300 hover:z-10"
          >
            {kw.word}
          </motion.span>
        );
      })}
    </div>
  );
};

export default WordCloud;
