import React, { useRef, useMemo } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, ContactShadows, Float } from "@react-three/drei";
import * as THREE from "three";
import CarModel from "./CarModel";

/**
 * Cinematic scroll-driven camera rig.
 * The camera orbits / dollies around the car based on a 0..1 progress value
 * driven by page scroll (passed via a shared ref to avoid re-renders).
 */

// Keyframed camera path: [angle (rad), radius, height, lookAtY]
const KEYFRAMES = [
  { t: 0.0, angle: Math.PI * 0.22, radius: 7.5, height: 1.6 }, // front 3/4
  { t: 0.15, angle: Math.PI * 0.5, radius: 6.4, height: 1.2 }, // side
  { t: 0.28, angle: Math.PI * 0.06, radius: 3.8, height: 0.9 }, // grille close-up
  { t: 0.42, angle: Math.PI * 0.35, radius: 5.2, height: 0.75 }, // wheels
  { t: 0.55, angle: Math.PI * 0.52, radius: 6.8, height: 1.3 }, // side profile
  { t: 0.7, angle: Math.PI * 0.85, radius: 5.6, height: 1.4 }, // rear 3/4
  { t: 0.85, angle: Math.PI * 1.02, radius: 4.6, height: 1.1 }, // taillights
  { t: 1.0, angle: Math.PI * 0.25, radius: 8.2, height: 1.9 }, // hero return
];

function samplePath(p) {
  const k = KEYFRAMES;
  if (p <= k[0].t) return k[0];
  for (let i = 0; i < k.length - 1; i++) {
    if (p >= k[i].t && p <= k[i + 1].t) {
      const local = (p - k[i].t) / (k[i + 1].t - k[i].t);
      // smoothstep for buttery transitions
      const e = local * local * (3 - 2 * local);
      const lerp = (a, b) => a + (b - a) * e;
      return {
        angle: lerp(k[i].angle, k[i + 1].angle),
        radius: lerp(k[i].radius, k[i + 1].radius),
        height: lerp(k[i].height, k[i + 1].height),
      };
    }
  }
  return k[k.length - 1];
}

function CameraRig({ progressRef }) {
  const { camera } = useThree();
  const current = useRef({ angle: KEYFRAMES[0].angle, radius: KEYFRAMES[0].radius, height: KEYFRAMES[0].height });
  const mouse = useRef({ x: 0, y: 0 });

  React.useEffect(() => {
    const onMove = (e) => {
      mouse.current.x = (e.clientX / innerWidth - 0.5) * 2;
      mouse.current.y = (e.clientY / innerHeight - 0.5) * 2;
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  useFrame((_, dt) => {
    const target = samplePath(progressRef.current);
    const c = current.current;
    const k = Math.min(1, dt * 4); // critically-damped feel

    // shortest-arc angle interpolation
    let dAngle = target.angle - c.angle;
    while (dAngle > Math.PI) dAngle -= Math.PI * 2;
    while (dAngle < -Math.PI) dAngle += Math.PI * 2;

    c.angle += dAngle * k;
    c.radius += (target.radius - c.radius) * k;
    c.height += (target.height - c.height) * k;

    const parallaxX = mouse.current.x * 0.35;
    const parallaxY = -mouse.current.y * 0.2;

    camera.position.set(
      Math.sin(c.angle) * c.radius + parallaxX,
      c.height + parallaxY,
      Math.cos(c.angle) * c.radius
    );
    camera.lookAt(0, 0.45, 0);
  });

  return null;
}

function Particles({ count = 180 }) {
  const ref = useRef();
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 16;
      arr[i * 3 + 1] = Math.random() * 5;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 16;
    }
    return arr;
  }, [count]);

  useFrame((state) => {
    if (ref.current) ref.current.rotation.y = state.clock.elapsedTime * 0.015;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.03}
        color="#c9a227"
        transparent
        opacity={0.45}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

export default function CarCanvas({ progressRef }) {
  const isMobile = useMemo(
    () => window.matchMedia("(max-width: 768px), (pointer: coarse)").matches,
    []
  );

  return (
    <Canvas
      shadows
      dpr={isMobile ? [1, 1.5] : [1, 2]}
      gl={{ antialias: true, alpha: true }}
      camera={{ fov: 40, near: 0.1, far: 100, position: [3, 1.6, 7] }}
      style={{ background: "transparent" }}
    >
      {/* dramatic studio lighting */}
      <ambientLight intensity={0.15} />
      <spotLight
        position={[6, 9, 6]}
        angle={0.5}
        penumbra={0.8}
        intensity={140}
        color="#fff5e0"
        castShadow={!isMobile}
        shadow-mapSize={[1024, 1024]}
      />
      <spotLight position={[-7, 6, -4]} angle={0.6} penumbra={1} intensity={60} color="#4a6cff" />
      <pointLight position={[0, 2, -8]} intensity={30} color="#c9a227" />

      <Float speed={1.2} floatIntensity={0.12} rotationIntensity={0}>
        <CarModel wingDeploy={progressRef} />
      </Float>

      <Particles count={isMobile ? 70 : 180} />
      <ContactShadows position={[0, -0.51, 0]} opacity={0.75} scale={14} blur={2.6} far={4} color="#000000" />

      <Environment preset="city" environmentIntensity={isMobile ? 0.5 : 0.8} />

      <CameraRig progressRef={progressRef} />
    </Canvas>
  );
}
