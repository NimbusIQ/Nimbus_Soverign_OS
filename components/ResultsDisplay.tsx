import React from 'react';
import type { SearchResult } from '../App';

interface ResultsDisplayProps {
  result?: SearchResult;
  error?: string;
  onReset: () => void;
}

const ResultsDisplay: React.FC<ResultsDisplayProps> = ({ result, error, onReset }) => {
  const renderGrounding = (chunks: SearchResult['groundingChunks']) => {
    if (!chunks || chunks.length === 0) return null;

    const validChunks = chunks.filter(chunk => chunk.web || chunk.maps);
    if (validChunks.length === 0) return null;

    return (
      <div className="mt-6 border-t border-nimbus-silver/20 pt-4">
        <h3 className="text-sm font-bold text-nimbus-silver tracking-wide uppercase">Sources</h3>
        <ul className="mt-2 space-y-2 text-sm">
          {validChunks.map((chunk, i) => {
            const source = chunk.web || chunk.maps;
            if (!source) return null;
            return (
              <li key={i} className="flex items-start">
                <span className="text-nimbus-navy mr-2">&#10142;</span>
                <a href={source.uri} target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:underline break-all">
                  {source.title || source.uri}
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    );
  }

  return (
    <div className="mt-8 w-full max-w-4xl bg-gradient-to-br from-nimbus-navy/10 to-nimbus-black/20 p-6 sm:p-8 rounded-2xl border border-nimbus-silver/20 animate-[fadeIn_0.5s_ease-out]">
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      {error ? (
        <div className="text-center">
          <h2 className="text-2xl font-bold text-red-500 mb-4">An Error Occurred</h2>
          <p className="text-nimbus-silver/80 whitespace-pre-wrap">{error}</p>
        </div>
      ) : result ? (
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold text-nimbus-white mb-4">Answer</h2>
          {/* A simple markdown renderer */}
          <div className="prose prose-invert prose-p:text-nimbus-silver/90 prose-headings:text-nimbus-white prose-strong:text-nimbus-white text-nimbus-silver/90 whitespace-pre-wrap">
            {result.text.split(/(\*\*.*?\*\*|\*.*?\*)/g).map((part, i) => {
              if (part.startsWith('**') && part.endsWith('**')) {
                return <strong key={i}>{part.slice(2, -2)}</strong>;
              }
              if (part.startsWith('*') && part.endsWith('*')) {
                return <em key={i}>{part.slice(1, -1)}</em>;
              }
              return part;
            })}
          </div>
          {renderGrounding(result.groundingChunks)}
        </div>
      ) : null}

      <div className="mt-8 text-center">
        <button
          onClick={onReset}
          className="bg-nimbus-navy/80 hover:bg-nimbus-navy text-nimbus-white px-6 py-2 rounded-full font-semibold transition-all duration-300 transform hover:scale-105"
        >
          Ask Another Question
        </button>
      </div>
    </div>
  );
};

export default ResultsDisplay;
