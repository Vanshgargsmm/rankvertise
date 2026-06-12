"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

/* Glowing portal sphere for the final CTA: dark core, fresnel aura, orbit ring */
function Portal() {
  const group = useRef();

  const shell = useMemo(
    () =>
      new THREE.ShaderMaterial({
        transparent: true,
        blending: THREE.AdditiveBlending,
        side: THREE.BackSide,
        depthWrite: false,
        uniforms: { uColor: { value: new THREE.Color("#8b5cf6") } },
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
            float fresnel = pow(1.0 - abs(dot(vNormal, vView)), 2.0);
            gl_FragColor = vec4(uColor, fresnel);
          }
        `,
      }),
    []
  );

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (group.current) {
      group.current.rotation.y = t * 0.2;
      group.current.scale.setScalar(1 + Math.sin(t * 1.4) * 0.04);
    }
  });

  return (
    <group ref={group}>
      <mesh>
        <sphereGeometry args={[1.1, 64, 64]} />
        <meshStandardMaterial color="#0c0c14" metalness={1} roughness={0.2} emissive="#1b1b3a" />
      </mesh>
      <mesh material={shell}>
        <sphereGeometry args={[1.4, 64, 64]} />
      </mesh>
      <mesh rotation-x={Math.PI / 2.2}>
        <torusGeometry args={[1.85, 0.015, 8, 120]} />
        <meshBasicMaterial color="#4f7cff" transparent opacity={0.8} />
      </mesh>
    </group>
  );
}

export default function PortalScene() {
  return (
    <Canvas dpr={[1, 1.6]} camera={{ position: [0, 0, 4.5], fov: 45 }} gl={{ alpha: true, antialias: true }}>
      <ambientLight intensity={0.3} />
      <pointLight position={[3, 3, 4]} intensity={20} color="#8b5cf6" />
      <pointLight position={[-4, -2, 2]} intensity={14} color="#4f7cff" />
      <Portal />
    </Canvas>
  );
}
