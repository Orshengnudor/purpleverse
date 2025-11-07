import { create } from "zustand";
import React from "react";

const useStore = create((set, get) => ({
  xp: Number(localStorage.getItem("pv_xp") || 0),
  discoveredCategories: JSON.parse(localStorage.getItem("pv_cats") || "[]"),
  visitedDapps: JSON.parse(localStorage.getItem("pv_visited") || "[]"),
  favorites: JSON.parse(localStorage.getItem("pv_favorites") || "[]"),
  searchHistory: JSON.parse(localStorage.getItem("pv_searches") || "[]"),
  
  addXP: (val) => {
    set((s) => {
      const newXp = s.xp + val;
      localStorage.setItem("pv_xp", newXp);
      return { xp: newXp };
    });
  },
  
  addBadge: (cat) => {
    set((s) => {
      if (s.discoveredCategories.includes(cat)) return {};
      const next = [...s.discoveredCategories, cat];
      localStorage.setItem("pv_cats", JSON.stringify(next));
      return { discoveredCategories: next };
    });
  },
  
  addVisitedDapp: (dappId) => {
    set((s) => {
      const visited = [...new Set([dappId, ...s.visitedDapps])].slice(0, 50); // Keep last 50
      localStorage.setItem("pv_visited", JSON.stringify(visited));
      return { visitedDapps: visited };
    });
  },
  
  toggleFavorite: (dappId) => {
    set((s) => {
      const favorites = s.favorites.includes(dappId)
        ? s.favorites.filter(id => id !== dappId)
        : [...s.favorites, dappId];
      localStorage.setItem("pv_favorites", JSON.stringify(favorites));
      return { favorites };
    });
  },
  
  addSearch: (query) => {
    if (!query.trim()) return;
    set((s) => {
      const searches = [...new Set([query, ...s.searchHistory])].slice(0, 10);
      localStorage.setItem("pv_searches", JSON.stringify(searches));
      return { searchHistory: searches };
    });
  }
}));

export const useXP = () => useStore();

export default function XPOverlay() {
  const { xp, discoveredCategories, visitedDapps, favorites } = useStore();
  
  return (
    <div className="absolute left-6 top-6 panel p-4 rounded-xl border border-white/10 z-50">
      <div className="space-y-3">
        {/* XP & Level */}
        <div>
          <div className="text-sm font-semibold text-white">Level {Math.floor(xp / 100) + 1}</div>
          <div className="text-xs text-gray-400">XP: {xp}</div>
          <div className="w-full bg-gray-700 rounded-full h-1.5 mt-1">
            <div 
              className="bg-purple-500 h-1.5 rounded-full transition-all duration-500"
              style={{ width: `${(xp % 100)}%` }}
            ></div>
          </div>
        </div>
        
        {/* Stats */}
        <div className="grid grid-cols-2 gap-2 text-xs">
          <div>
            <div className="text-gray-400">Badges</div>
            <div className="text-white font-medium">{discoveredCategories.length}</div>
          </div>
          <div>
            <div className="text-gray-400">Visited</div>
            <div className="text-white font-medium">{visitedDapps.length}</div>
          </div>
          <div>
            <div className="text-gray-400">Favorites</div>
            <div className="text-white font-medium">{favorites.length}</div>
          </div>
          <div>
            <div className="text-gray-400">Cities</div>
            <div className="text-white font-medium">{discoveredCategories.length}</div>
          </div>
        </div>
        
        {/* Badge Preview */}
        {discoveredCategories.length > 0 && (
          <div className="flex gap-1 flex-wrap">
            {discoveredCategories.slice(0, 4).map((category, index) => (
              <div 
                key={category}
                className="w-2 h-2 rounded-full bg-purple-500"
                title={category}
              />
            ))}
            {discoveredCategories.length > 4 && (
              <div className="text-xs text-gray-400">+{discoveredCategories.length - 4}</div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}