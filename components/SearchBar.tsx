import React, { useState, useCallback } from 'react';

interface SearchBarProps {
  onSearch: (location: string) => void;
  isLoading: boolean;
}

const SearchBar: React.FC<SearchBarProps> = ({ onSearch, isLoading }) => {
  const [input, setInput] = useState('');

  const handleSubmit = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim()) {
      onSearch(input.trim());
    }
  }, [input, onSearch]);

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-md mx-auto mb-8 relative z-10">
      <div className="relative group">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="输入城市 (例如: 北京, 上海, 纽约)..."
          disabled={isLoading}
          className="w-full px-6 py-4 rounded-full bg-white/20 border border-white/30 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/50 backdrop-blur-md shadow-lg transition-all text-lg"
        />
        <button
          type="submit"
          disabled={isLoading}
          className="absolute right-2 top-2 bottom-2 aspect-square bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-colors disabled:opacity-50"
        >
          {isLoading ? (
            <i className="fas fa-spinner fa-spin text-white"></i>
          ) : (
            <i className="fas fa-search text-white"></i>
          )}
        </button>
      </div>
    </form>
  );
};

export default SearchBar;