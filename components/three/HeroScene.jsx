"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import * as THREE from "three";

/* Metallic core representing Rankvertise: dark chrome with cinematic lighting */
function CoreSphere() {
  return (
    <mesh castShadow>
      <icosahedronGeometry args={[1.35, 24]} />
      <meshPhysicalMaterial
        color="#16161e"
        metalness={1}
        roughness={0.22}
        clearcoat={1}
        clearcoatRoughness={0.18}
      />
    </mesh>
  );
}

/* GLSL fresnel rim glow rendered on a back-faced shell around the core */
function GlowShell() {
  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        transparent: true,
        blending: THREE.AdditiveBlending,
        side: THREE.BackSide,
        depthWrite: false,
        uniforms: { uColor: { value: new THREE.Color("#6d6df5") } },
        vertexShader: `
          varying vec3 vNormal;
          varying vec3 vView;
          void main() {
            vNormal = normalize(normalMatrix * normal);
            vec4 mv = modelViewMatrix * vec4(position, 1.0);
            vView = normalize(-mv.xyz);
            gl_Position = projectionMatrix * mv;
          }
        `,
        fragmentShader: `
          uniform vec3 uColor;
          varying vec3 vNormal;
          varying vec3 vView;
          void main() {
            float fresnel = pow(1.0 - abs(dot(vNormal, vView)), 2.5);
            gl_FragColor = vec4(uColor, fresnel * 0.9);
          }
        `,
      }),
    []
  );
  return (
    <mesh material={material}>
      <icosahedronGeometry args={[1.52, 24]} />
    </mesh>
  );
}

/* Orbiting data rings suggesting analytics streams and ranking orbits */
function DataRings() {
  const a = useRef();
  const b = useRef();
  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (a.current) {
      a.current.rotation.z = t * 0.25;
      a.current.rotation.x = Math.PI / 2.4;
    }
    if (b.current) {
      b.current.rotation.z = -t * 0.18;
      b.current.rotation.x = Math.PI / 1.8;
    }
  });
  return (
    <>
      <mesh ref={a}>
        <torusGeometry args={[2.05, 0.012, 8, 128]} />
        <meshBasicMaterial color="#4f7cff" transparent opacity={0.7} />
      </mesh>
      <mesh ref={b}>
        <torusGeometry args={[2.45, 0.008, 8, 128]} />
        <meshBasicMaterial color="#8b5cf6" transparent opacity={0.5} />
      </mesh>
    </>
  );
}

/* Floating particle field surrounding the core */
function Particles({ count = 600 }) {
  const ref = useRef();
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 2.2 + Math.random() * 3.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      arr[i * 3 + 2] = r * Math.cos(phi);
    }
    return arr;
  }, [count]);

  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += delta * 0.03;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.02} color="#9bb4ff" transparent opacity={0.7} sizeAttenuation />
    </points>
  );
}

/* Mouse-reactive rig: parallax rotation + interactive light that follows the cursor */
function Rig({ children }) {
  const group = useRef();
  const light = useRef();
  useFrame((state, delta) => {
    const { x, y } = state.pointer;
    if (group.current) {
      group.current.rotation.y = THREE.MathUtils.damp(group.current.rotation.y, x * 0.5, 2.5, delta);
      group.current.rotation.x = THREE.MathUtils.damp(group.current.rotation.x, -y * 0.35, 2.5, delta);
    }
    if (light.current) {
      light.current.position.set(x * 6, y * 4, 4);
      light.current.intensity = 18 + Math.abs(x) * 25;
    }
  });
  return (
    <group ref={group}>
      <pointLight ref={light} color="#4f7cff" intensity={18} distance={20} />
      {children}
    </group>
  );
}

export default function HeroScene() {
  return (
    <Canvas
      dpr={[1, 1.8]}
      camera={{ position: [0, 0, 6], fov: 42 }}
      gl={{ antialias: true, alpha: true }}
      shadows
    >
      <ambientLight intensity={0.25} />
      <directionalLight position={[4, 6, 5]} intensity={2.2} color="#ffffff" castShadow />
      <pointLight position={[-5, -3, -4]} intensity={14} color="#8b5cf6" />
      <Rig>
        <Float speed={1.2} rotationIntensity={0.4} floatIntensity={0.6}>
          <CoreSphere />
          <GlowShell />
          <DataRings />
        </Float>
        <Particles />
      </Rig>
    </Canvas>
  );
}
