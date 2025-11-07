import React from 'react';
import { useMonadData } from '../hooks/useMonadData';

export default function NetworkStatus() {
  const { blockData, gasPrice, loading } = useMonadData();

  const formatGasPrice = (hex) => {
    if (!hex) return '--';
    const wei = parseInt(hex, 16);
    return (wei / 1e9).toFixed(2) + ' Gwei';
  };

  return (
    <div className="absolute left-6 top-32 z-50 panel p-3 rounded-xl border border-white/10">
      <div className="text-xs space-y-1">
        <div className="flex items-center justify-between">
          <span className="text-gray-400">Network:</span>
          <span className="text-green-400 font-medium">Monad Testnet</span>
        </div>
        
        <div className="flex items-center justify-between">
          <span className="text-gray-400">Latest Block:</span>
          <span className="text-white font-mono">
            {loading ? '...' : blockData ? parseInt(blockData.result, 16) : '--'}
          </span>
        </div>
        
        <div className="flex items-center justify-between">
          <span className="text-gray-400">Gas Price:</span>
          <span className="text-yellow-400 font-mono">
            {loading ? '...' : formatGasPrice(gasPrice?.result)}
          </span>
        </div>
        
        <div className="flex items-center justify-between">
          <span className="text-gray-400">Status:</span>
          <div className="flex items-center">
            <div className="w-2 h-2 bg-green-500 rounded-full mr-1"></div>
            <span className="text-green-400">Live</span>
          </div>
        </div>
      </div>
    </div>
  );
}