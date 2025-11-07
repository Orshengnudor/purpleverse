import React, { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Text } from "@react-three/drei";

export default function DappBuilding({ dapp, onClick, isSelected }) {
  const ref = useRef();
  const [hovered, setHovered] = useState(false);

  // Make buildings taller so they're visible
  const height = Math.max(3, Math.log10((dapp.tvl || 1) + 1) * 3);

  useFrame((_, delta) => {
    if (ref.current) {
      // Subtle floating animation
      ref.current.position.y = dapp.coords[1] + Math.sin(Date.now() * 0.001) * 0.2;
      
      // Slow rotation
      ref.current.rotation.y += 0.005;
    }
  });

  const getCategoryColor = () => {
    const colors = {
      'DeFi': '#7A33FF',
      'Gaming': '#00D4AA',
      'NFT': '#FF6B6B',
      'Social': '#FF8BBD', 
      'Infrastructure': '#4DABF7',
      'AI': '#FFA500',
      'RWA': '#FFD700',
      'Betting': '#8B5CF6',
      'Prediction Market': '#06D6A0',
      'DePIN': '#118AB2',
      'default': '#7A33FF'
    };
    return colors[dapp.category] || colors.default;
  };

  const buildingColor = getCategoryColor();
  const scale = hovered || isSelected ? 1.2 : 1;

  return (
    <group ref={ref} position={dapp.coords} scale={scale}>
      {/* Main Building */}
      <mesh
        castShadow
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
        onClick={(e) => {
          e.stopPropagation();
          console.log("Clicked dApp:", dapp.name);
          onClick(dapp);
        }}
      >
        <boxGeometry args={[3, height, 3]} />
        <meshStandardMaterial 
          color={buildingColor}
          metalness={0.6}
          roughness={0.3}
          emissive={buildingColor}
          emissiveIntensity={hovered ? 0.3 : 0}
        />
      </mesh>

      {/* Platform base */}
      <mesh position={[0, -height/2 - 0.5, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[2, 2, 0.5, 16]} />
        <meshStandardMaterial 
          color="#333333"
          metalness={0.3}
          roughness={0.7}
        />
      </mesh>

      {/* Building Name Label - SIMPLIFIED NO FONT */}
      <Text
        position={[0, height/2 + 0.8, 2]}
        fontSize={0.5}
        color="#ffffff"
        anchorX="center"
        anchorY="middle"
        maxWidth={4}
        textAlign="center"
      >
        {dapp.name}
      </Text>

      {/* Category Badge - SIMPLIFIED NO FONT */}
      <Text
        position={[0, height/2 + 0.2, 2]}
        fontSize={0.3}
        color={buildingColor}
        anchorX="center"
        anchorY="middle"
        maxWidth={4}
        textAlign="center"
      >
        {dapp.category}
      </Text>

      {/* Glow effect when selected */}
      {isSelected && (
        <mesh position={[0, height/2, 0]}>
          <sphereGeometry args={[4, 16, 16]} />
          <meshBasicMaterial 
            color={buildingColor}
            transparent
            opacity={0.1}
          />
        </mesh>
      )}
    </group>
  );
}