import React from 'react';
import { Text } from '@react-three/drei';

// Simple text component with fallback fonts
export default function DappLabel({ position, text, color, fontSize = 0.5, category = false }) {
  return (
    <Text
      position={position}
      fontSize={fontSize}
      color={color}
      anchorX="center"
      anchorY="middle"
      font="/fonts/Inter-Bold.woff"
      maxWidth={4}
      textAlign="center"
      onError={(err) => {
        console.log('Font load error, using system font:', err);
        // This will automatically fall back to system fonts
      }}
    >
      {text}
    </Text>
  );
}