// CityFilter.jsx - Updated with search functionality
import React, { useState, useMemo } from "react";
import { useXP } from "./XPSystem";

const solarSystems = [
  { 
    id: 'all', 
    name: '🌌 Entire Galaxy', 
    color: '#6B7280',
    description: 'Explore all worlds across the Monad universe',
    visited: true
  },
  { 
    id: 'favorites', 
    name: '⭐ Favorite Worlds', 
    color: '#FFD700',
    description: 'Your personally curated collection of worlds',
    visited: true
  },
  { 
    id: 'DeFi', 
    name: '💎 DeFi', 
    color: '#7A33FF',
    description: 'Financial protocols and decentralized exchanges'
  },
  { 
    id: 'Gaming', 
    name: '🎮 Gaming', 
    color: '#00D4AA',
    description: 'Play-to-earn worlds and gaming metaverses'
  },
  { 
    id: 'NFT', 
    name: '🖼️ NFT', 
    color: '#FF6B6B',
    description: 'Digital art and collectible worlds'
  },
  { 
    id: 'Social', 
    name: '👥 Social', 
    color: '#FF8BBD',
    description: 'Community platforms and social networking'
  },
  { 
    id: 'Infrastructure', 
    name: '⚙️ Infrastructure', 
    color: '#4DABF7',
    description: 'Developer tools and blockchain infrastructure'
  }
];

export default function SolarSystemFilter({ selectedSystem, onSystemSelect, dapps, searchQuery, onSearchChange }) {
  const [isOpen, setIsOpen] = useState(false);
  const { addXP, discoveredCategories, favorites } = useXP();

  const handleSystemClick = (system) => {
    if (!system.visited && system.id !== 'all' && system.id !== 'favorites') {
      addXP(50);
      system.visited = true;
    }
    
    onSystemSelect(system.id);
    setIsOpen(false);
  };

  const getCurrentSystem = () => solarSystems.find(sys => sys.id === selectedSystem) || solarSystems[0];
  
  // FIX: Properly filter favorites using the favorites array from XPSystem
  const favoriteDapps = dapps.filter(dapp => favorites.includes(dapp.id));

  // Filter dapps based on search query for the current system
  const filteredDapps = useMemo(() => {
    if (!searchQuery.trim()) return dapps;
    
    return dapps.filter(dapp => 
      dapp.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      dapp.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (dapp.description && dapp.description.toLowerCase().includes(searchQuery.toLowerCase()))
    );
  }, [dapps, searchQuery]);

  return (
    <div className="absolute right-6 top-20 z-50">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="panel p-4 rounded-xl border border-white/10 hover:border-white/20 transition-all duration-300 flex items-center gap-3 bg-gray-900/80 backdrop-blur-sm"
      >
        <div className="text-2xl">🌌</div>
        <div className="text-left">
          <div className="text-white font-medium text-sm">{getCurrentSystem().name}</div>
          <div className="text-xs text-gray-400">
            {selectedSystem === 'favorites' 
              ? `${favoriteDapps.length} favorites` 
              : `${filteredDapps.length} worlds`
            }
          </div>
        </div>
      </button>

      {isOpen && (
        <div className="absolute right-0 top-full mt-2 panel rounded-xl border border-white/10 overflow-hidden w-80 max-h-96 overflow-y-auto bg-gray-900/95 backdrop-blur-sm z-50">
          {/* Search Bar */}
          <div className="p-3 border-b border-white/5">
            <div className="relative">
              <input
                type="text"
                placeholder="Search dApps by name or category..."
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                className="w-full px-3 py-2 pl-9 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-purple-500 transition-colors text-sm"
              />
              <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
                <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
            </div>
            {searchQuery && (
              <div className="text-xs text-gray-400 mt-2">
                Found {filteredDapps.length} dApps matching "{searchQuery}"
              </div>
            )}
          </div>

          {/* Category List */}
          <div className="max-h-64 overflow-y-auto">
            {solarSystems.map((system) => {
              const isVisited = system.visited || system.id === 'all' || system.id === 'favorites' || discoveredCategories.includes(system.id);
              const isActive = selectedSystem === system.id;
              const showFavoriteCount = system.id === 'favorites';
              
              return (
                <button
                  key={system.id}
                  onClick={() => handleSystemClick(system)}
                  className={`w-full p-3 text-left border-b border-white/5 last:border-b-0 transition-all duration-200 ${
                    isActive 
                      ? 'bg-purple-600/20' 
                      : 'hover:bg-white/5'
                  } ${!isVisited ? 'opacity-80' : ''}`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="text-lg">{system.name.split(' ')[0]}</div>
                      <span className={`text-sm ${isVisited ? 'text-white' : 'text-gray-400'}`}>
                        {system.name.split(' ').slice(1).join(' ')}
                      </span>
                    </div>
                    {showFavoriteCount && (
                      <div className="text-xs text-yellow-400 bg-white/10 px-2 py-1 rounded">
                        {favoriteDapps.length}
                      </div>
                    )}
                  </div>
                  <p className="text-xs text-gray-400 mt-1">
                    {system.description}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}