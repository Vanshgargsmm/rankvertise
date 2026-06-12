"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import * as THREE from "three";

/* A distinct floating geometry per service, morphing on hover */
const GEOMS = [
  () => new THREE.IcosahedronGeometry(1.2, 0),
  () => new THREE.TorusKnotGeometry(0.85, 0.3, 140, 20),
  () => new THREE.OctahedronGeometry(1.25, 0),
  () => new THREE.DodecahedronGeometry(1.2, 0),
  () => new THREE.TorusGeometry(1, 0.38, 24, 80),
  () => new THREE.ConeGeometry(1, 1.8, 5),
];

function Morph({ activeIndex, color }) {
  const group = useRef();
  const solid = useRef();
  const target = useMemo(() => new THREE.Color(color), [color]);
  const geom = useMemo(() => GEOMS[activeIndex % GEOMS.length](), [activeIndex]);

  useFrame((_, delta) => {
    if (group.current) {
      group.current.rotation.x += delta * 0.35;
      group.current.rotation.y += delta * 0.5;
    }
    if (solid.current) {
      const lerp = Math.min(delta * 4, 1);
      solid.current.material.color.lerp(target, lerp);
      solid.current.material.emissive.lerp(target, lerp);
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.6} floatIntensity={1.2}>
      <group ref={group}>
        <mesh ref={solid} geometry={geom}>
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={0.25}
            metalness={0.85}
            roughness={0.25}
          />
        </mesh>
        {/* Wireframe halo shell around the solid form */}
        <mesh geometry={geom} scale={1.18}>
          <meshBasicMaterial color={color} wireframe transparent opacity={0.18} />
        </mesh>
      </group>
    </Float>
  );
}

export default function ServiceObject({ activeIndex = 0, color = "#4f7cff" }) {
  return (
    <Canvas dpr={[1, 1.6]} camera={{ position: [0, 0, 4.2], fov: 45 }} gl={{ alpha: true, antialias: true }}>
      <ambientLight intensity={0.4} />
      <pointLight position={[4, 4, 5]} intensity={20} color="#ffffff" />
      <pointLight position={[-5, -2, -3]} intensity={12} color="#8b5cf6" />
      <Morph activeIndex={activeIndex} color={color} />
    </Canvas>
  );
}
