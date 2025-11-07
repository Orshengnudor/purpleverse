// CelestialBody.jsx - Adjusted for better spacing
import React, { useRef, useState, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import * as THREE from "three";

export default function CelestialBody({ 
  dapp, 
  onClick, 
  isSelected, 
  startPosition,
  movementEnabled
}) {
  const ref = useRef();
  const [hovered, setHovered] = useState(false);
  
  // Slightly larger cubes for better visibility with spacing
  const size = useRef(1.2 + Math.random() * 0.2); // 1.2-1.4 size

  const texture = useMemo(() => {
    try {
      const logoPath = `/logos/${dapp.id}.png`;
      const textureLoader = new THREE.TextureLoader();
      return textureLoader.load(logoPath, undefined, undefined, (err) => {
        console.log(`Logo not found for ${dapp.name}, using fallback`);
      });
    } catch (error) {
      console.log(`Error loading logo for ${dapp.name}:`, error);
      return null;
    }
  }, [dapp.id, dapp.name]);

  useFrame(() => {
    if (ref.current) {
      // Continuous spinning animation
      ref.current.rotation.y += 0.01;
      ref.current.rotation.x += 0.005;
      
      // Subtle hover effect
      if (hovered) {
        ref.current.position.y = startPosition[1] + 0.3;
      } else {
        ref.current.position.y = startPosition[1];
      }
    }
  });

  const handleClick = (e) => {
    e.stopPropagation();
    if (dapp) {
      onClick(dapp);
    }
  };

  if (!dapp) {
    return null;
  }

  const boxColor = getRandomColor();

  return (
    <group ref={ref} position={startPosition}>
      {/* 3D Box with Logo Texture */}
      <mesh
        castShadow
        receiveShadow
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
        onClick={handleClick}
      >
        <boxGeometry args={[size.current, size.current, size.current]} />
        
        {texture ? (
          <meshStandardMaterial 
            map={texture}
            roughness={0.3}
            metalness={0.2}
          />
        ) : (
          <meshStandardMaterial 
            color={boxColor}
            roughness={0.2}
            metalness={0.3}
          />
        )}
      </mesh>

      {/* Name Label - Show on hover */}
      {hovered && (
        <Html position={[0, -size.current - 0.8, 0]} center>
          <div className="bg-black/90 px-3 py-2 rounded-lg text-white text-sm font-bold border border-white/20 backdrop-blur-sm text-center whitespace-nowrap min-w-[100px]">
            {dapp.name}
          </div>
        </Html>
      )}

      {/* Selection Glow */}
      {isSelected && (
        <mesh>
          <boxGeometry args={[size.current * 1.4, size.current * 1.4, size.current * 1.4]} />
          <meshBasicMaterial 
            color="#ffffff"
            transparent
            opacity={0.15}
            wireframe
          />
        </mesh>
      )}

      {/* Hover Effect */}
      {hovered && (
        <mesh>
          <boxGeometry args={[size.current * 1.2, size.current * 1.2, size.current * 1.2]} />
          <meshBasicMaterial 
            color="#ffffff"
            transparent
            opacity={0.1}
          />
        </mesh>
      )}
    </group>
  );
}

function getRandomColor() {
  const colors = [
    '#2E86AB', '#A23B72', '#F18F01', '#C73E1D', '#3A7CA5',
    '#2F6690', '#4CB963', '#3A0CA3', '#7209B7', '#4361EE',
    '#4CC9F0', '#560BAD', '#B5179E', '#480CA8', '#3F37C9'
  ];
  return colors[Math.floor(Math.random() * colors.length)];
}