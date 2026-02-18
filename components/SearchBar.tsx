
import React, { useState } from 'react';
import { Search, MapPin } from 'lucide-react';

interface SearchBarProps {
  onSearch: (location: string) => void;
  loading: boolean;
}

const SearchBar: React.FC<SearchBarProps> = ({ onSearch, loading }) => {
  const [query, setQuery] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query.trim());
    }
  };

  const handleDetectLocation = () => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition((position) => {
        onSearch(`${position.coords.latitude}, ${position.coords.longitude}`);
      }, (error) => {
        console.error("Error detecting location", error);
        alert("Could not access location. Please search manually.");
      });
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto mb-10 space-y-4">
      <form onSubmit={handleSubmit} className="relative group">
        <div className="absolute left-5 top-1/2 -translate-y-1/2 text-white/30 group-focus-within:text-blue-400 transition-colors">
          <Search size={20} />
        </div>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search city, zip code, or region..."
          className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-14 pr-32 text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-blue-500/30 transition-all text-lg glass"
          disabled={loading}
        />
        <button
          type="submit"
          disabled={loading}
          className="absolute right-2 top-1/2 -translate-y-1/2 bg-blue-600 hover:bg-blue-500 text-white px-5 py-2 rounded-xl transition-all font-semibold disabled:opacity-50 shadow-lg shadow-blue-900/20"
        >
          {loading ? '...' : 'Explore'}
        </button>
      </form>
      <button 
        onClick={handleDetectLocation}
        disabled={loading}
        className="flex items-center gap-2 text-sm text-white/40 hover:text-blue-400 transition-colors mx-auto px-4 py-2"
      >
        <MapPin size={14} />
        Use current location
      </button>
    </div>
  );
};

export default SearchBar;
