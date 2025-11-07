// CityScene.jsx - Fixed pagination visibility
import React, { Suspense, useMemo, useState, useEffect } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Html, Stars } from "@react-three/drei";
import CelestialBody from "./CelestialBody";
import { useXP } from "./XPSystem";

export default function CityScene({ onSelectDapp, selectedDapp, selectedSystem, searchQuery, allDapps }) {
  const { favorites } = useXP();
  const [currentPage, setCurrentPage] = useState(0);
  const cubesPerPage = 15; // 3 rows × 5 columns

  // Filter dapps
  const filteredDapps = useMemo(() => {
    if (!Array.isArray(allDapps)) return [];
    
    let filtered = allDapps;
    
    if (selectedSystem === 'favorites') {
      filtered = allDapps.filter(dapp => 
        dapp.isFavorite || favorites.includes(dapp.id)
      );
    } else if (selectedSystem !== 'all') {
      filtered = allDapps.filter(dapp => dapp.category === selectedSystem);
    }
    
    if (searchQuery.trim()) {
      filtered = filtered.filter(dapp => 
        dapp.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (dapp.category && dapp.category.toLowerCase().includes(searchQuery.toLowerCase()))
      );
    }
    
    return filtered;
  }, [allDapps, selectedSystem, searchQuery, favorites]);

  // Reset to page 0 when filters change
  useEffect(() => {
    setCurrentPage(0);
  }, [selectedSystem, searchQuery, filteredDapps.length]);

  // Get current page dapps
  const currentDapps = useMemo(() => {
    const startIndex = currentPage * cubesPerPage;
    return filteredDapps.slice(startIndex, startIndex + cubesPerPage);
  }, [filteredDapps, currentPage]);

  const totalPages = Math.ceil(filteredDapps.length / cubesPerPage);

  // Create grid positions for current page
  const displayDapps = useMemo(() => {
    if (currentDapps.length === 0) return [];
    
    const gridDapps = [];
    const cols = 5;
    const horizontalSpacing = 4.5;
    const verticalSpacing = 3.5;
    
    for (let i = 0; i < currentDapps.length; i++) {
      const dapp = currentDapps[i];
      
      const row = Math.floor(i / cols);
      const col = i % cols;
      
      const x = (col - 2) * horizontalSpacing;
      const y = 4 - (row * verticalSpacing);
      const z = 0;
      
      gridDapps.push({
        ...dapp,
        startPosition: [x, y, z],
        index: i
      });
    }
    
    return gridDapps;
  }, [currentDapps]);

  return (
    <div className="w-full h-screen bg-black flex flex-col">
      {/* Canvas - Fixed size */}
      <div className="flex-1 relative">
        <Canvas 
          camera={{ 
            position: [0, 3, 20],
            fov: 45,
          }}
        >
          <Stars radius={100} depth={50} count={2000} factor={4} saturation={0} />
          
          <ambientLight intensity={0.8} />
          <directionalLight position={[15, 15, 15]} intensity={1} />
          <pointLight position={[0, 0, 20]} intensity={0.5} />

          <Suspense fallback={
            <Html center>
              <div className="text-white bg-black/50 p-4 rounded-lg">Loading dApps...</div>
            </Html>
          }>
            {displayDapps.length > 0 ? (
              displayDapps.map((dappData) => (
                <CelestialBody 
                  key={`${dappData.id}-${currentPage}-${dappData.index}`}
                  dapp={dappData}
                  startPosition={dappData.startPosition}
                  movementEnabled={false}
                  onClick={() => onSelectDapp(dappData)}
                  isSelected={selectedDapp?.id === dappData.id}
                />
              ))
            ) : (
              <Html center>
                <div className="text-white bg-black/50 p-4 rounded-lg">
                  {selectedSystem === 'favorites' 
                    ? 'No favorite dApps yet. Click the heart on any dApp to add it to favorites!'
                    : searchQuery
                    ? `No dApps found matching "${searchQuery}"`
                    : `No dApps found in ${selectedSystem}`
                  }
                </div>
              </Html>
            )}
          </Suspense>
          
          <OrbitControls 
            enablePan={true}
            enableZoom={true}
            enableRotate={true}
            minDistance={12}
            maxDistance={40}
          />
        </Canvas>
      </div>

      {/* Pagination Controls - Always show when there are dapps */}
      {filteredDapps.length > 0 && (
        <div className="flex justify-center items-center gap-4 p-4 border-t border-white/10 bg-gray-900/80 backdrop-blur-sm">
          <button
            onClick={() => setCurrentPage(prev => Math.max(0, prev - 1))}
            disabled={currentPage === 0}
            className="px-4 py-2 rounded-lg bg-white/5 border border-white/10 disabled:opacity-30 disabled:cursor-not-allowed hover:bg-white/10 transition-colors text-white text-sm font-medium"
          >
            ← Previous
          </button>
          
          <div className="text-sm text-gray-300 min-w-[120px] text-center">
            Page {currentPage + 1} of {totalPages}
          </div>
          
          <button
            onClick={() => setCurrentPage(prev => Math.min(totalPages - 1, prev + 1))}
            disabled={currentPage >= totalPages - 1}
            className="px-4 py-2 rounded-lg bg-white/5 border border-white/10 disabled:opacity-30 disabled:cursor-not-allowed hover:bg-white/10 transition-colors text-white text-sm font-medium"
          >
            Next →
          </button>
        </div>
      )}

      {/* Show page info even when no pagination controls are needed */}
      {filteredDapps.length > 0 && totalPages === 1 && (
        <div className="flex justify-center items-center p-4 border-t border-white/10 bg-gray-900/80 backdrop-blur-sm">
          <div className="text-sm text-gray-300">
            {filteredDapps.length} dApps • Page 1 of 1
          </div>
        </div>
      )}

      {/* Grid Info Footer */}
      <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 panel p-3 rounded-xl border border-white/10 bg-gray-900/80 backdrop-blur-sm z-30">
        <div className="text-xs text-center text-gray-300">
          {filteredDapps.length} dApps • {selectedSystem === 'all' ? 'Entire Galaxy' : selectedSystem}
          {totalPages > 1 && ` • Page ${currentPage + 1}/${totalPages}`}
        </div>
      </div>

      {/* Quick Page Navigation for many pages */}
      {totalPages > 3 && (
        <div className="fixed bottom-20 left-1/2 transform -translate-x-1/2 panel p-2 rounded-lg border border-white/10 bg-gray-900/80 backdrop-blur-sm z-30">
          <div className="text-xs text-gray-300 flex gap-1">
            {Array.from({ length: Math.min(5, totalPages) }, (_, i) => (
              <button
                key={i}
                onClick={() => setCurrentPage(i)}
                className={`w-6 h-6 rounded text-xs ${
                  currentPage === i 
                    ? 'bg-purple-500 text-white' 
                    : 'bg-white/5 hover:bg-white/10'
                }`}
              >
                {i + 1}
              </button>
            ))}
            {totalPages > 5 && <span className="text-gray-400 px-1">...</span>}
          </div>
        </div>
      )}
    </div>
  );
}