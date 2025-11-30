import React, { useState, useRef } from 'react';

interface SearchInterfaceProps {
  onSearch: (query: string, useSearch: boolean, useMaps: boolean) => void;
  isLoading: boolean;
}

const SearchIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
    </svg>
);

const SearchInterface: React.FC<SearchInterfaceProps> = ({ onSearch, isLoading }) => {
  const [query, setQuery] = useState('');
  const [useSearch, setUseSearch] = useState(true);
  const [useMaps, setUseMaps] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isLoading) {
      onSearch(query, useSearch, useMaps);
      inputRef.current?.blur();
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      <form onSubmit={handleSubmit} className="relative">
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Ask Nimbus anything..."
          disabled={isLoading}
          className="w-full bg-nimbus-black/50 border border-nimbus-silver/30 rounded-full pl-6 pr-24 py-4 focus:outline-none focus:ring-2 focus:ring-nimbus-navy transition text-nimbus-white text-lg placeholder-nimbus-silver/60"
          aria-label="Search query"
        />
        <button
          type="submit"
          disabled={isLoading || !query.trim()}
          className="absolute right-2 top-1/2 -translate-y-1/2 bg-nimbus-navy hover:bg-blue-800 text-nimbus-white px-6 py-3 rounded-full font-bold nimbus-glow transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
          aria-label="Submit search"
        >
          <SearchIcon />
        </button>
      </form>
      <div className="mt-4 flex items-center justify-center gap-6 text-sm text-nimbus-silver/80">
        <label className="flex items-center gap-2 cursor-pointer hover:text-nimbus-white transition">
            <input 
              type="checkbox" 
              checked={useSearch} 
              onChange={() => setUseSearch(!useSearch)} 
              className="form-checkbox bg-nimbus-black/50 border-nimbus-silver/50 text-nimbus-navy focus:ring-nimbus-navy rounded cursor-pointer" 
              aria-labelledby="search-label"
            />
            <span id="search-label">Google Search</span>
        </label>
        <label className="flex items-center gap-2 cursor-pointer hover:text-nimbus-white transition">
            <input 
              type="checkbox" 
              checked={useMaps} 
              onChange={() => setUseMaps(!useMaps)} 
              className="form-checkbox bg-nimbus-black/50 border-nimbus-silver/50 text-nimbus-navy focus:ring-nimbus-navy rounded cursor-pointer" 
              aria-labelledby="maps-label"
            />
            <span id="maps-label">Google Maps</span>
        </label>
      </div>
    </div>
  );
};

export default SearchInterface;
