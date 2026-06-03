"use client";

import { useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, Points, PointMaterial } from "@react-three/drei";
import * as THREE from "three";

// Generate random particle positions
const particlePositions = new Float32Array(
  Array.from({ length: 600 }, () => (Math.random() - 0.5) * 8).flatMap((val) => [val, (Math.random() - 0.5) * 8, (Math.random() - 0.5) * 8])
);

function InteractiveCenterpiece() {
  const meshRef = useRef<THREE.Group>(null);
  const outerRef = useRef<THREE.Mesh>(null);
  const innerRef = useRef<THREE.Mesh>(null);
  
  // Track hover state for color changes
  const [hovered, setHovered] = useState(false);

  useFrame((state) => {
    if (!meshRef.current) return;

    // Track mouse pointer (normalized coordinates from -1 to 1)
    const { x, y } = state.pointer;

    // Smoothly rotate the group towards the cursor
    meshRef.current.rotation.y = THREE.MathUtils.lerp(meshRef.current.rotation.y, x * 0.8, 0.05);
    meshRef.current.rotation.x = THREE.MathUtils.lerp(meshRef.current.rotation.x, -y * 0.8, 0.05);

    // Constant subtle spinning for outer and inner objects
    if (outerRef.current) {
      outerRef.current.rotation.y += 0.005;
      outerRef.current.rotation.x += 0.002;
    }
    if (innerRef.current) {
      innerRef.current.rotation.y -= 0.008;
      innerRef.current.rotation.z += 0.005;
    }
  });

  return (
    <group ref={meshRef}>
      {/* Dynamic float effect for the main structure */}
      <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
        {/* Outer wireframe torus knot */}
        <mesh
          ref={outerRef}
          onPointerOver={() => setHovered(true)}
          onPointerOut={() => setHovered(false)}
        >
          <torusKnotGeometry args={[1, 0.28, 120, 16, 2, 3]} />
          <meshBasicMaterial
            color={hovered ? "#00f0ff" : "#bd00ff"}
            wireframe
            transparent
            opacity={0.7}
          />
        </mesh>

        {/* Inner solid glowing octahedron */}
        <mesh ref={innerRef}>
          <octahedronGeometry args={[0.5]} />
          <meshBasicMaterial
            color={hovered ? "#39ff14" : "#00f0ff"}
            wireframe
            transparent
            opacity={0.8}
          />
        </mesh>
        
        {/* Subtle glowing core */}
        <mesh>
          <sphereGeometry args={[0.15, 16, 16]} />
          <meshBasicMaterial color="#ffffff" transparent opacity={0.3} />
        </mesh>
      </Float>
    </group>
  );
}

function Starfield() {
  const pointsRef = useRef<THREE.Points>(null);

  useFrame((state) => {
    if (!pointsRef.current) return;
    // Rotate the particle field very slowly
    pointsRef.current.rotation.y = state.clock.getElapsedTime() * 0.015;
    pointsRef.current.rotation.x = state.clock.getElapsedTime() * 0.005;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[particlePositions, 3]}
        />
      </bufferGeometry>
      <PointMaterial
        transparent
        color="#00f0ff"
        size={0.035}
        sizeAttenuation={true}
        depthWrite={false}
        opacity={0.5}
      />
    </points>
  );
}

export default function Scene3D() {
  return (
    <div className="w-full h-full relative">
      <Canvas
        camera={{ position: [0, 0, 4.5], fov: 60 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1.5} color="#00f0ff" />
        <pointLight position={[-10, -10, -10]} intensity={1} color="#bd00ff" />
        
        <InteractiveCenterpiece />
        <Starfield />
      </Canvas>
    </div>
  );
}
