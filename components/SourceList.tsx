import React from 'react';
import { GroundingChunk } from '../types';

interface SourceListProps {
  chunks: GroundingChunk[];
}

const SourceList: React.FC<SourceListProps> = ({ chunks }) => {
  // Filter out chunks that don't have web info
  const validSources = chunks.filter((c: GroundingChunk) => c.web?.uri && c.web?.title);
  
  // Deduplicate sources by URI
  const uniqueSources = Array.from(new Map(validSources.map((item: GroundingChunk) => [item.web!.uri, item])).values());

  if (uniqueSources.length === 0) return null;

  return (
    <div className="mt-8 w-full max-w-2xl">
      <h4 className="text-xs font-bold uppercase tracking-widest text-white/50 mb-3 ml-2">信息来源 (Google Search)</h4>
      <div className="flex flex-wrap gap-2">
        {uniqueSources.map((chunk: GroundingChunk, idx: number) => (
          <a
            key={idx}
            href={chunk.web?.uri}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-2 bg-black/20 hover:bg-black/30 transition-colors px-3 py-2 rounded-lg text-xs text-white/80 border border-white/10"
          >
            <i className="fas fa-link text-white/40"></i>
            <span className="truncate max-w-[150px]">{chunk.web?.title}</span>
          </a>
        ))}
      </div>
    </div>
  );
};

export default SourceList;