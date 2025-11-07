import React, { useState, useMemo } from 'react';

export default function SearchBar({ dapps, onFilter }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [tvlRange, setTvlRange] = useState([0, 50000000]);
  const [isOpen, setIsOpen] = useState(false);

  const categories = useMemo(() => {
    const uniqueCats = [...new Set(dapps.map(dapp => dapp.category))];
    return ['all', ...uniqueCats];
  }, [dapps]);

  const handleSearch = (query) => {
    setSearchQuery(query);
    applyFilters(query, selectedCategory, tvlRange);
  };

  const applyFilters = (query, category, range) => {
    const filtered = dapps.filter(dapp => {
      const matchesSearch = dapp.name.toLowerCase().includes(query.toLowerCase()) ||
                           dapp.category.toLowerCase().includes(query.toLowerCase());
      const matchesCategory = category === 'all' || dapp.category === category;
      const matchesTvl = dapp.tvl >= range[0] && dapp.tvl <= range[1];
      
      return matchesSearch && matchesCategory && matchesTvl;
    });
    
    onFilter(filtered);
  };

  return (
    <div className="absolute right-6 top-20 z-40">
      {/* Search Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="panel p-3 rounded-xl border border-white/10 hover:border-white/20 transition-all duration-300 flex items-center gap-3"
      >
        <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        <span className="text-white font-medium text-sm">Search dApps</span>
      </button>

      {/* Dropdown Content */}
      {isOpen && (
        <div className="mt-2 panel p-4 rounded-xl border border-white/10 w-80">
          <div className="space-y-4">
            {/* Search Input */}
            <div>
              <label className="text-sm font-medium text-gray-300 mb-2 block">
                Search dApps
              </label>
              <input
                type="text"
                placeholder="Search 80+ dApps..."
                value={searchQuery}
                onChange={(e) => handleSearch(e.target.value)}
                className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-purple-500 transition-colors"
              />
            </div>

            {/* Category Filter */}
            <div>
              <label className="text-sm font-medium text-gray-300 mb-2 block">
                Category
              </label>
              <select
                value={selectedCategory}
                onChange={(e) => {
                  setSelectedCategory(e.target.value);
                  applyFilters(searchQuery, e.target.value, tvlRange);
                }}
                className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:border-purple-500 transition-colors"
              >
                {categories.map(category => (
                  <option key={category} value={category}>
                    {category === 'all' ? 'All Categories' : category}
                  </option>
                ))}
              </select>
            </div>

            {/* TVL Range Filter */}
            <div>
              <label className="text-sm font-medium text-gray-300 mb-2 block">
                TVL Range: ${(tvlRange[0] / 1000000).toFixed(1)}M - ${(tvlRange[1] / 1000000).toFixed(1)}M
              </label>
              <div className="flex space-x-2">
                <input
                  type="range"
                  min="0"
                  max="50000000"
                  step="1000000"
                  value={tvlRange[0]}
                  onChange={(e) => {
                    const newRange = [parseInt(e.target.value), tvlRange[1]];
                    setTvlRange(newRange);
                    applyFilters(searchQuery, selectedCategory, newRange);
                  }}
                  className="flex-1"
                />
                <input
                  type="range"
                  min="0"
                  max="50000000"
                  step="1000000"
                  value={tvlRange[1]}
                  onChange={(e) => {
                    const newRange = [tvlRange[0], parseInt(e.target.value)];
                    setTvlRange(newRange);
                    applyFilters(searchQuery, selectedCategory, newRange);
                  }}
                  className="flex-1"
                />
              </div>
            </div>

            {/* Quick Stats */}
            <div className="pt-2 border-t border-white/10">
              <div className="text-xs text-gray-400">
                Showing {dapps.length} dApps • Monad Testnet
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}