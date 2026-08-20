"use client";

import { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Sphere, MeshDistortMaterial, OrbitControls } from "@react-three/drei";
import * as THREE from "three";

function Molecule() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.15;
      groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.1) * 0.1;
    }
  });

  const atoms: [number, number, number, number, string][] = [
    [0, 0, 0, 0.5, "#2d8f7e"],
    [1.2, 0.4, 0.3, 0.35, "#ffffff"],
    [-1.1, 0.5, -0.2, 0.35, "#ffffff"],
    [0.3, -1.0, 0.4, 0.35, "#ffffff"],
    [-0.4, 0.8, 1.0, 0.3, "#fbbf24"],
    [0.8, -0.6, -0.9, 0.3, "#fbbf24"],
  ];

  return (
    <group ref={groupRef}>
      {atoms.map(([x, y, z, size, color], i) => (
        <Float key={i} speed={1.5} rotationIntensity={0.2} floatIntensity={0.4}>
          <Sphere args={[size, 32, 32]} position={[x, y, z]}>
            <meshStandardMaterial
              color={color}
              metalness={0.3}
              roughness={0.2}
              emissive={color}
              emissiveIntensity={0.1}
            />
          </Sphere>
        </Float>
      ))}
      <Sphere args={[1.8, 64, 64]} position={[0, 0, 0]}>
        <MeshDistortMaterial
          color="#2d8f7e"
          attach="material"
          distort={0.25}
          speed={1.5}
          roughness={0.1}
          metalness={0.4}
          transparent
          opacity={0.08}
        />
      </Sphere>
    </group>
  );
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={1.2} color="#ffffff" />
      <directionalLight position={[-5, -5, -5]} intensity={0.4} color="#2d8f7e" />
      <pointLight position={[0, 5, 0]} intensity={0.8} color="#fbbf24" />
      <Molecule />
    </>
  );
}

function Hero3DFallback() {
  return (
    <div className="flex h-full w-full items-center justify-center">
      <div className="relative h-64 w-64 animate-pulse-slow">
        <div className="absolute inset-0 rounded-full bg-brand-500/20 blur-3xl" />
        <svg viewBox="0 0 200 200" className="h-full w-full">
          <circle cx="100" cy="100" r="80" fill="none" stroke="#2d8f7e" strokeWidth="1" opacity="0.3" />
          <circle cx="100" cy="60" r="15" fill="#2d8f7e" />
          <circle cx="60" cy="130" r="12" fill="#ffffff" stroke="#2d8f7e" strokeWidth="2" />
          <circle cx="140" cy="130" r="12" fill="#ffffff" stroke="#2d8f7e" strokeWidth="2" />
          <circle cx="100" cy="150" r="10" fill="#fbbf24" />
          <line x1="100" y1="75" x2="68" y2="118" stroke="#f59e0b" strokeWidth="2" />
          <line x1="100" y1="75" x2="132" y2="118" stroke="#f59e0b" strokeWidth="2" />
          <line x1="100" y1="142" x2="100" y2="75" stroke="#f59e0b" strokeWidth="2" />
        </svg>
      </div>
    </div>
  );
}

export function Hero3D() {
  return (
    <div className="h-[400px] w-full lg:h-[500px]">
      <Suspense fallback={<Hero3DFallback />}>
        <Canvas
          camera={{ position: [0, 0, 5], fov: 45 }}
          dpr={[1, 1.5]}
          gl={{ antialias: true, alpha: true }}
          style={{ background: "transparent" }}
        >
          <Scene />
          <OrbitControls enableZoom={false} enablePan={false} enableRotate={true} autoRotate={false} maxPolarAngle={Math.PI / 1.9} minPolarAngle={-Math.PI / 2} />
        </Canvas>
      </Suspense>
    </div>
  );
}
