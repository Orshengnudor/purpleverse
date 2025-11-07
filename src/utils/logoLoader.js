import React from 'react';

// Auto-detects logo path and handles errors
export function useDappLogo(dappId) {
  const [logoPath, setLogoPath] = React.useState(null);
  const [error, setError] = React.useState(false);

  React.useEffect(() => {
    // Clean the dappId to match your filename (remove spaces, special chars if needed)
    const cleanId = dappId.replace(/\s+/g, '').replace(/[^a-zA-Z0-9]/g, '');
    
    // Try different image formats automatically
    const formats = ['.jpg', '.jpeg', '.png', '.svg', '.webp'];
    let currentFormat = 0;

    const tryNextFormat = () => {
      if (currentFormat >= formats.length) {
        setError(true);
        return;
      }

      const testPath = `/logos/${cleanId}${formats[currentFormat]}`;
      const img = new Image();
      
      img.onload = () => {
        setLogoPath(testPath);
        setError(false);
      };
      
      img.onerror = () => {
        currentFormat++;
        tryNextFormat();
      };
      
      img.src = testPath;
    };

    tryNextFormat();
  }, [dappId]);

  return { logoPath, error };
}