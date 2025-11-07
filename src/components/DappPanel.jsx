// DappPanel.jsx - Added scrollable content
import React, { useEffect, useState, useRef } from "react";
import { useXP } from "./XPSystem";
import { dappFullData } from "../data/dappData";
import { useDappLogo } from "../utils/logoLoader";
import { useDappRealData } from "../hooks/useDappRealData";

export default function DappPanel({ dapp, onClose }) {
  const { addXP, discoveredCategories, addBadge, addVisitedDapp, toggleFavorite, favorites } = useXP();
  const { logoPath, error } = useDappLogo(dapp.id);
  const [isFavorite, setIsFavorite] = useState(false);
  const panelContentRef = useRef(null);
  
  // Get real blockchain data
  const realData = useDappRealData(dapp);
  
  // Get full dApp data from our centralized object
  const fullData = dappFullData[dapp.id] || {
    description: "Explore this innovative dApp on the Monad ecosystem.",
    website: "https://monad.xyz/ecosystem",
    twitter: "https://twitter.com/monad_xyz", 
    tags: ["Monad Ecosystem"],
    category: dapp.category
  };

  useEffect(() => {
    // Award XP and track visit
    addXP(15);
    addVisitedDapp(dapp.id);
    
    if (!discoveredCategories.includes(dapp.category)) {
      addBadge(dapp.category);
      addXP(25);
    }
    
    // Sync favorite state properly
    setIsFavorite(favorites.includes(dapp.id));

    // Scroll to top when panel opens
    if (panelContentRef.current) {
      panelContentRef.current.scrollTop = 0;
    }
  }, [dapp, favorites, addXP, addVisitedDapp, addBadge, discoveredCategories]);

  const handleFavorite = () => {
    toggleFavorite(dapp.id);
    setIsFavorite(!isFavorite);
    addXP(5);
    
    // Update the dapp's isFavorite status for immediate UI update
    dapp.isFavorite = !isFavorite;
  };

  const getCategoryColor = () => {
    const colors = {
      'DeFi': 'bg-purple-500/20 text-purple-300 border-purple-500/40',
      'Gaming': 'bg-green-500/20 text-green-300 border-green-500/40',
      'NFT': 'bg-red-500/20 text-red-300 border-red-500/40',
      'Social': 'bg-pink-500/20 text-pink-300 border-pink-500/40',
      'Infrastructure': 'bg-blue-500/20 text-blue-300 border-blue-500/40',
      'AI': 'bg-orange-500/20 text-orange-300 border-orange-500/40',
      'RWA': 'bg-yellow-500/20 text-yellow-300 border-yellow-500/40',
      'Betting': 'bg-indigo-500/20 text-indigo-300 border-indigo-500/40',
      'Prediction Market': 'bg-teal-500/20 text-teal-300 border-teal-500/40',
      'DePIN': 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40',
      'DEX': 'bg-purple-500/20 text-purple-300 border-purple-500/40',
      'default': 'bg-gray-500/20 text-gray-300 border-gray-500/40'
    };
    return colors[fullData.category] || colors.default;
  };

  // Use real data if available, fallback to mock data
  const displayTvl = realData.loading ? (dapp.tvl || 0) : realData.tvl;
  const displayTxCount = realData.loading ? (dapp.txCount || 0) : realData.txCount;
  const displayActiveUsers = realData.loading ? (dapp.activeUsers || 0) : realData.activeUsers;
  const displayPrice = realData.price > 0 ? realData.price : null;
  const displayVolume = realData.volume24h > 0 ? realData.volume24h : null;

  return (
    <div 
      ref={panelContentRef}
      className="h-full flex flex-col overflow-y-auto scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent"
    >
      {/* Header with Logo */}
      <div className="flex items-start justify-between mb-6">
        <div className="flex items-center gap-4">
          {/* Auto-detected Logo */}
          <div className="w-16 h-16 rounded-xl bg-gray-800 border-2 border-white/10 shadow-lg flex items-center justify-center">
            {logoPath && !error ? (
              <img 
                src={logoPath}
                alt={`${dapp.name} logo`}
                className="w-12 h-12 rounded-lg object-cover"
              />
            ) : (
              <div className="text-2xl font-bold text-gray-400">
                {dapp.name.charAt(0)}
              </div>
            )}
          </div>
          
          <div>
            <h2 className="text-2xl font-bold text-white">{dapp.name}</h2>
            <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getCategoryColor()}`}>
              {fullData.category}
            </span>
            {displayPrice && (
              <div className="text-sm text-green-400 font-semibold mt-1">
                ${displayPrice.toFixed(4)}
              </div>
            )}
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          {/* Favorite Button */}
          <button 
            onClick={handleFavorite}
            className={`p-2 rounded-lg transition-all duration-300 ${
              isFavorite 
                ? 'bg-red-500/20 text-red-400 border-red-500/40' 
                : 'bg-white/5 text-gray-400 border-white/10 hover:bg-white/10'
            } border`}
            title={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
          >
            {isFavorite ? '❤️' : '🤍'}
          </button>
          
          {/* Close Button */}
          <button 
            onClick={onClose}
            className="p-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-sm font-medium transition-all duration-300"
          >
            ✕
          </button>
        </div>
      </div>

      {/* Description */}
      <div className="mb-6">
        <p className="text-gray-300 text-sm leading-relaxed">
          {fullData.description}
        </p>
      </div>

      {/* Stats - Now with real data */}
      <div className="grid grid-cols-2 gap-3 mb-6">
        <div className="p-3 rounded-lg bg-white/5 border border-white/5 text-center">
          <div className="text-xs text-gray-400 mb-1">TVL</div>
          <div className="text-sm font-semibold text-white">
            {realData.loading ? '...' : formatNumber(displayTvl)}
          </div>
          {realData.loading && (
            <div className="text-xs text-yellow-400 mt-1">Loading...</div>
          )}
        </div>
        <div className="p-3 rounded-lg bg-white/5 border border-white/5 text-center">
          <div className="text-xs text-gray-400 mb-1">Transactions</div>
          <div className="text-sm font-semibold text-white">
            {realData.loading ? '...' : formatNumber(displayTxCount)}
          </div>
          {realData.loading && (
            <div className="text-xs text-yellow-400 mt-1">Loading...</div>
          )}
        </div>
        <div className="p-3 rounded-lg bg-white/5 border border-white/5 text-center">
          <div className="text-xs text-gray-400 mb-1">Active Users</div>
          <div className="text-sm font-semibold text-white">
            {realData.loading ? '...' : formatNumber(displayActiveUsers)}
          </div>
          {realData.loading && (
            <div className="text-xs text-yellow-400 mt-1">Loading...</div>
          )}
        </div>
        {displayVolume && (
          <div className="p-3 rounded-lg bg-white/5 border border-white/5 text-center">
            <div className="text-xs text-gray-400 mb-1">24h Volume</div>
            <div className="text-sm font-semibold text-white">
              {formatNumber(displayVolume)}
            </div>
          </div>
        )}
      </div>

      {/* Tags */}
      {fullData.tags && fullData.tags.length > 0 && (
        <div className="mb-6">
          <h3 className="text-sm font-semibold text-gray-300 mb-2">Features</h3>
          <div className="flex flex-wrap gap-2">
            {fullData.tags.map((tag, index) => (
              <span 
                key={index}
                className="px-2 py-1 rounded-md bg-white/5 border border-white/5 text-xs text-gray-300"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Real-time Data Indicator */}
      <div className={`mb-6 p-3 rounded-lg border backdrop-blur-sm ${
        realData.loading 
          ? 'bg-yellow-500/10 border-yellow-500/20' 
          : 'bg-green-500/10 border-green-500/20'
      }`}>
        <div className="flex items-center justify-between">
          <div className={`text-xs font-medium ${
            realData.loading ? 'text-yellow-400' : 'text-green-400'
          }`}>
            {realData.loading ? 'Fetching Live Data...' : 'Live Blockchain Data'}
          </div>
          <div className="flex items-center">
            <div className={`w-2 h-2 rounded-full mr-2 animate-pulse ${
              realData.loading ? 'bg-yellow-500' : 'bg-green-500'
            }`}></div>
            <span className={`text-xs ${
              realData.loading ? 'text-yellow-300' : 'text-green-300'
            }`}>
              {realData.loading ? 'Updating...' : 'Live from chain'}
            </span>
          </div>
        </div>
        {realData.error && (
          <div className="text-xs text-red-400 mt-2">
            Data limited: {realData.error}
          </div>
        )}
      </div>

      {/* Action Buttons - Sticky at bottom */}
      <div className="mt-auto pt-6 space-y-3 sticky bottom-0 bg-gray-900/90 backdrop-blur-sm -mx-6 -mb-6 p-6 border-t border-white/5">
        <a 
          href={fullData.website}
          target="_blank"
          rel="noopener noreferrer"
          className="block w-full px-4 py-3 bg-purple-600 hover:bg-purple-700 text-white text-center rounded-lg font-semibold transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/25"
        >
          Visit dApp
        </a>
        
        <div className="flex gap-2">
          <a 
            href={fullData.twitter}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 px-4 py-3 bg-blue-500/10 hover:bg-blue-500/20 border border-blue-500/30 text-blue-300 text-center rounded-lg font-medium transition-all duration-300 flex items-center justify-center gap-2"
          >
            <TwitterIcon />
            Twitter
          </a>
          <a 
            href={fullData.website}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 px-4 py-3 bg-white/5 hover:bg-white/10 border border-white/10 text-gray-300 text-center rounded-lg font-medium transition-all duration-300 flex items-center justify-center gap-2"
          >
            <WebsiteIcon />
            Website
          </a>
        </div>
      </div>
    </div>
  );
}

// Icons remain the same...
const TwitterIcon = () => (
  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
  </svg>
);

const WebsiteIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"/>
  </svg>
);

function formatNumber(n) {
  if (!n && n !== 0) return "—";
  if (n >= 1e9) return (n / 1e9).toFixed(1) + "B";
  if (n >= 1e6) return (n / 1e6).toFixed(1) + "M";
  if (n >= 1e3) return (n / 1e3).toFixed(1) + "K";
  return n.toString();
}