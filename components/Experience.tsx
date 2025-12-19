
import React, { useMemo, useRef, useState, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { 
  OrbitControls, 
  PerspectiveCamera, 
  Float, 
  Stars, 
  Environment,
  ContactShadows,
  MeshDistortMaterial
} from '@react-three/drei';
import * as THREE from 'three';
import { TreeConfig, OrnamentData } from '../types';
import { EMERALD_DARK, GOLD_METALLIC } from '../constants';

const Ornament = ({ position, size, color }: OrnamentData) => {
  return (
    <mesh position={position}>
      <sphereGeometry args={[size, 32, 32]} />
      <meshStandardMaterial 
        color={color} 
        metalness={0.9} 
        roughness={0.1} 
        emissive={color}
        emissiveIntensity={0.2}
      />
    </mesh>
  );
};

const Cross = ({ config }: { config: TreeConfig }) => {
  return (
    <group position={[0, 4.5, 0]}>
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[0.15, 0.8, 0.15]} />
        <meshStandardMaterial 
          color={GOLD_METALLIC} 
          emissive={GOLD_METALLIC} 
          emissiveIntensity={config.lightIntensity * 0.5} 
          metalness={1}
          roughness={0.1}
        />
      </mesh>
      <mesh position={[0, 0.15, 0]}>
        <boxGeometry args={[0.5, 0.15, 0.15]} />
        <meshStandardMaterial 
          color={GOLD_METALLIC} 
          emissive={GOLD_METALLIC} 
          emissiveIntensity={config.lightIntensity * 0.5} 
          metalness={1}
          roughness={0.1}
        />
      </mesh>
      <pointLight intensity={2} color={GOLD_METALLIC} distance={3} />
    </group>
  );
};

const TreeBranch = ({ scale, position, rotationY, color }: any) => {
  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      <mesh>
        <coneGeometry args={[1.5 * scale, 2.5 * scale, 8]} />
        <meshStandardMaterial 
          color={color} 
          flatShading 
          metalness={0.4} 
          roughness={0.6}
        />
      </mesh>
    </group>
  );
};

const ChristmasTree = ({ config }: { config: TreeConfig }) => {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += 0.005 * config.rotationSpeed;
    }
  });

  const ornaments = useMemo(() => {
    const items: OrnamentData[] = [];
    const count = 40;
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 12;
      const y = (i / count) * 6 - 3;
      const radius = (1 - (y + 3) / 7) * 2;
      items.push({
        position: [Math.cos(angle) * radius, y + 1, Math.sin(angle) * radius],
        size: 0.12 + Math.random() * 0.08,
        color: config.ornamentColor
      });
    }
    return items;
  }, [config.ornamentColor]);

  return (
    <group ref={groupRef}>
      <mesh position={[0, -3, 0]}>
        <cylinderGeometry args={[0.3, 0.4, 2, 12]} />
        <meshStandardMaterial color="#2d1d11" />
      </mesh>
      <TreeBranch position={[0, -1, 0]} scale={2.0} color={EMERALD_DARK} />
      <TreeBranch position={[0, 0.8, 0]} scale={1.6} color={EMERALD_DARK} />
      <TreeBranch position={[0, 2.2, 0]} scale={1.2} color={EMERALD_DARK} />
      <TreeBranch position={[0, 3.2, 0]} scale={0.8} color={EMERALD_DARK} />
      <Cross config={config} />
      {ornaments.map((orn, idx) => <Ornament key={idx} {...orn} />)}
    </group>
  );
};

const ResponsiveCamera = () => {
  const { viewport } = useThree();
  const isMobile = viewport.width < 7;
  return (
    <PerspectiveCamera 
      makeDefault 
      position={[0, isMobile ? 1 : 2, isMobile ? 16 : 12]} 
      fov={isMobile ? 35 : 45} 
    />
  );
};

export const Scene = ({ config }: { config: TreeConfig }) => {
  return (
    <Canvas shadows dpr={[1, 2]}>
      <ResponsiveCamera />
      <OrbitControls 
        enablePan={false} 
        minDistance={8} 
        maxDistance={25} 
        autoRotate={false}
      />
      
      <color attach="background" args={['#011611']} />
      <fog attach="fog" args={['#011611', 10, 30]} />

      <ambientLight intensity={0.2} />
      <spotLight 
        position={[10, 15, 10]} 
        angle={0.2} 
        penumbra={1} 
        intensity={config.lightIntensity * 4} 
        castShadow 
        color={GOLD_METALLIC}
      />
      <pointLight 
        position={[-10, -10, -10]} 
        intensity={1.5} 
        color={EMERALD_DARK} 
      />

      <Float speed={1.5} rotationIntensity={0.1} floatIntensity={0.3}>
        <ChristmasTree config={config} />
      </Float>

      <Stars radius={100} depth={50} count={3000} factor={4} saturation={0} fade speed={1} />
      
      <ContactShadows 
        position={[0, -3.5, 0]} 
        opacity={0.4} 
        scale={20} 
        blur={2} 
        far={4.5} 
      />

      <Environment preset="night" />
    </Canvas>
  );
};
