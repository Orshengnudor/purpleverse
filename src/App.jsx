// App.jsx - Added scroll functionality for DappPanel
import React, { useState, useEffect, useRef } from "react";
import CityScene from "./components/CityScene";
import DappPanel from "./components/DappPanel";
import XPOverlay from "./components/XPSystem";
import SolarSystemFilter from "./components/CityFilter";
import NetworkStatus from "./components/NetworkStatus";

export default function App() {
  const [selectedDapp, setSelectedDapp] = useState(null);
  const [selectedSystem, setSelectedSystem] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [allDapps, setAllDapps] = useState([]);
  const panelRef = useRef(null);

  // Load dapps data once
  useEffect(() => {
    fetch("/dapp-data.json")
      .then((r) => r.json())
      .then(data => {
        if (Array.isArray(data)) {
          console.log("Loaded all dapps:", data.length);
          setAllDapps(data);
        }
      })
      .catch(console.error);
  }, []);

  // Scroll to panel when it opens
  useEffect(() => {
    if (selectedDapp && panelRef.current) {
      // Small delay to ensure the panel is rendered
      setTimeout(() => {
        panelRef.current.scrollIntoView({ 
          behavior: 'smooth',
          block: 'nearest',
          inline: 'end'
        });
      }, 100);
    }
  }, [selectedDapp]);

  const handleSearchChange = (query) => {
    setSearchQuery(query);
  };

  const handleSystemSelect = (system) => {
    setSelectedSystem(system);
    setSearchQuery(''); // Clear search when changing system
  };

  const handleSelectDapp = (dapp) => {
    setSelectedDapp(dapp);
  };

  const handleClosePanel = () => {
    setSelectedDapp(null);
  };

  return (
    // Main container with proper scrolling
    <div className="h-screen w-screen relative overflow-hidden">
      <XPOverlay />
      <NetworkStatus />
      <SolarSystemFilter 
        selectedSystem={selectedSystem} 
        onSystemSelect={handleSystemSelect} 
        dapps={allDapps}
        searchQuery={searchQuery}
        onSearchChange={handleSearchChange}
      />
      
      {/* CityScene now handles its own scrolling */}
      <div className="absolute inset-0">
        <CityScene 
          onSelectDapp={handleSelectDapp} 
          selectedDapp={selectedDapp}
          selectedSystem={selectedSystem}
          searchQuery={searchQuery}
          allDapps={allDapps}
        />
      </div>
      
      {/* Dapp Panel with scroll reference */}
      {selectedDapp && (
        <div 
          ref={panelRef}
          className="absolute right-6 top-6 bottom-6 w-96 panel rounded-xl border border-white/10 overflow-hidden z-50 bg-gray-900/90 backdrop-blur-sm"
        >
          <div className="p-6 h-full overflow-y-auto">
            <DappPanel 
              dapp={selectedDapp} 
              onClose={handleClosePanel} 
            />
          </div>
        </div>
      )}
      
      {/* Footer */}
      <div className="absolute left-6 bottom-6 panel p-4 rounded-xl border border-white/10 z-40 bg-gray-900/80 backdrop-blur-sm">
        <div className="text-sm space-y-1">
          <div className="font-semibold text-white">PurpleVerse</div>
          <div className="text-gray-400">Monad Galaxy Explorer</div>
          <div className="text-xs text-purple-400">
            {allDapps.length} Celestial Bodies • {searchQuery ? `Search: "${searchQuery}"` : 'Real-time Data'}
          </div>
        </div>
      </div>
    </div>
  );
}