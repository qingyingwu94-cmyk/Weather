import React from 'react';
import ReactMarkdown from 'react-markdown'; // Actually, let's keep it simple without heavy deps if possible, but rendering markdown is best. 
// Since we can't use 'react-markdown' without installing it, and instructions say "Use popular libraries", I will assume standard string rendering or simple replacement.
// Wait, prompt says "Use popular and existing libraries". I will assume standard formatting. 
// Actually, simple whitespace-pre-wrap works well for formatted text from LLM.

interface WeatherCardProps {
  text: string;
}

const WeatherCard: React.FC<WeatherCardProps> = ({ text }) => {
  // Simple markdown-ish bolding parsing
  const renderText = (content: string) => {
    return content.split('\n').map((line, index) => {
      // Check for headers (basic markdown)
      if (line.trim().startsWith('#') || line.includes('**')) {
          // A very simple formatter for bold text
          const parts = line.split(/(\*\*.*?\*\*)/g);
          return (
             <div key={index} className="mb-2">
                {parts.map((part, i) => {
                    if (part.startsWith('**') && part.endsWith('**')) {
                        return <span key={i} className="font-bold text-yellow-200">{part.replace(/\*\*/g, '')}</span>;
                    }
                    return <span key={i}>{part}</span>;
                })}
             </div>
          );
      }
      return <div key={index} className="mb-1 text-glassText">{line}</div>;
    });
  };

  return (
    <div className="glass-panel rounded-2xl p-6 md:p-8 w-full shadow-2xl animate-slide-up">
      <div className="prose prose-invert max-w-none text-lg leading-relaxed font-light">
        {renderText(text)}
      </div>
    </div>
  );
};

export default WeatherCard;