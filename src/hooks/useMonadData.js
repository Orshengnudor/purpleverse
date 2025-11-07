import { useState, useEffect } from 'react';

export function useMonadData() {
  const [blockData, setBlockData] = useState(null);
  const [gasPrice, setGasPrice] = useState(null);
  const [loading, setLoading] = useState(true);

  const ALCHEMY_RPC = 'https://monad-testnet.g.alchemy.com/v2/so4p75tNoYss5HTs_G7CC';

  useEffect(() => {
    const fetchBlockData = async () => {
      try {
        // Get latest block
        const blockResponse = await fetch(ALCHEMY_RPC, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            jsonrpc: "2.0",
            id: 1,
            method: "eth_blockNumber",
            params: []
          })
        });
        
        const blockResult = await blockResponse.json();
        
        // Get gas price
        const gasResponse = await fetch(ALCHEMY_RPC, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            jsonrpc: "2.0",
            id: 1,
            method: "eth_gasPrice",
            params: []
          })
        });
        
        const gasResult = await gasResponse.json();
        
        setBlockData(blockResult);
        setGasPrice(gasResult);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching Monad data:', error);
        setLoading(false);
      }
    };

    fetchBlockData();
    const interval = setInterval(fetchBlockData, 15000); // Update every 15 seconds
    
    return () => clearInterval(interval);
  }, []);

  return { blockData, gasPrice, loading };
}