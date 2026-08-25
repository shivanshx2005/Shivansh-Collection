import React, { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";

/**
 * CarModel — a procedurally built luxury supercar.
 * Low-poly but carefully sculpted: cab-forward stance, wide haunches,
 * active rear wing, quad exhausts. No external assets required.
 */

const BODY_PAINT = { color: "#1a1c22", metalness: 0.9, roughness: 0.22 };
const CARBON = { color: "#0d0d0f", metalness: 0.6, roughness: 0.4 };
const GLASS = { color: "#111318", metalness: 0.95, roughness: 0.05 };

function Wheel({ x }) {
  return (
    <group position={[x, 0.34, 0]} rotation={[0, 0, Math.PI / 2]}>
      {/* tire */}
      <mesh castShadow>
        <cylinderGeometry args={[0.34, 0.34, 0.26, 32]} />
        <meshStandardMaterial color="#0a0a0a" roughness={0.9} />
      </mesh>
      {/* rim */}
      <mesh position={[x > 0 ? 0.14 : -0.14, 0, 0]}>
        <cylinderGeometry args={[0.21, 0.21, 0.03, 24]} />
        <meshStandardMaterial color="#b8b8bd" metalness={1} roughness={0.25} />
      </mesh>
      {/* brake caliper hint */}
      <mesh position={[x > 0 ? 0.12 : -0.12, 0, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.15, 0.02, 8, 20]} />
        <meshStandardMaterial color="#c9a227" metalness={0.7} roughness={0.35} />
      </mesh>
      {/* spokes */}
      {[...Array(6)].map((_, i) => (
        <mesh key={i} rotation={[(i * Math.PI) / 3, 0, 0]} position={[x > 0 ? 0.13 : -0.13, 0, 0]}>
          <boxGeometry args={[0.02, 0.36, 0.05]} />
          <meshStandardMaterial color="#9a9aa0" metalness={1} roughness={0.35} />
        </mesh>
      ))}
    </group>
  );
}

function Headlight({ side }) {
  return (
    <group position={[side * 1.62, 0.62, 0.52]} rotation={[0, side * -0.15, 0]}>
      <mesh>
        <boxGeometry args={[0.28, 0.07, 0.06]} />
        <meshStandardMaterial
          color="#ffffff"
          emissive="#eaf2ff"
          emissiveIntensity={2.4}
        />
      </mesh>
    </group>
  );
}

function Taillight({ side }) {
  return (
    <mesh position={[side * 0.62, 0.72, -1.98]}>
      <boxGeometry args={[0.5, 0.05, 0.04]} />
      <meshStandardMaterial color="#ff2020" emissive="#ff1a1a" emissiveIntensity={2} />
    </mesh>
  );
}

export default function CarModel({ wingDeploy = 0 }) {
  const wingRef = useRef();

  useFrame((_, dt) => {
    if (wingRef.current) {
      const target = -wingDeploy * 0.45;
      wingRef.current.rotation.x += (target - wingRef.current.rotation.x) * Math.min(1, dt * 5);
    }
  });

  const body = useMemo(
    () => (
      <group>
        {/* main lower body */}
        <mesh position={[0, 0.48, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.94, 0.42, 4.3]} />
          <meshStandardMaterial {...BODY_PAINT} />
        </mesh>

        {/* sculpted hood (tapered wedge) */}
        <mesh position={[0, 0.72, 1.15]} rotation={[0.09, 0, 0]} castShadow>
          <boxGeometry args={[1.78, 0.16, 1.9]} />
          <meshStandardMaterial {...BODY_PAINT} />
        </mesh>

        {/* cabin / glasshouse */}
        <mesh position={[0, 1.02, -0.15]} castShadow>
          <boxGeometry args={[1.55, 0.42, 1.9]} />
          <meshStandardMaterial {...BODY_PAINT} />
        </mesh>
        {/* windshield */}
        <mesh position={[0, 1.0, 0.82]} rotation={[0.55, 0, 0]}>
          <boxGeometry args={[1.45, 0.04, 1.05]} />
          <meshStandardMaterial {...GLASS} transparent opacity={0.85} />
        </mesh>
        {/* roof */}
        <mesh position={[0, 1.23, -0.18]}>
          <boxGeometry args={[1.5, 0.05, 1.75]} />
          <meshStandardMaterial {...CARBON} />
        </mesh>
        {/* rear glass */}
        <mesh position={[0, 1.0, -1.15]} rotation={[-0.65, 0, 0]}>
          <boxGeometry args={[1.42, 0.04, 0.95]} />
          <meshStandardMaterial {...GLASS} transparent opacity={0.85} />
        </mesh>

        {/* front splitter */}
        <mesh position={[0, 0.24, 2.18]} castShadow>
          <boxGeometry args={[1.96, 0.08, 0.35]} />
          <meshStandardMaterial {...CARBON} />
        </mesh>

        {/* rear diffuser */}
        <mesh position={[0, 0.28, -2.18]}>
          <boxGeometry args={[1.9, 0.14, 0.3]} />
          <meshStandardMaterial {...CARBON} />
        </mesh>

        {/* side skirts — aero channels */}
        {[-1, 1].map((s) => (
          <mesh key={s} position={[s * 0.99, 0.32, 0]}>
            <boxGeometry args={[0.06, 0.14, 3.2]} />
            <meshStandardMaterial {...CARBON} />
          </mesh>
        ))}

        {/* rear haunches */}
        {[-1, 1].map((s) => (
          <mesh key={`h${s}`} position={[s * 0.92, 0.68, -1.35]} castShadow>
            <boxGeometry args={[0.18, 0.3, 1.2]} />
            <meshStandardMaterial {...BODY_PAINT} />
          </mesh>
        ))}

        {/* grille intake */}
        <mesh position={[0, 0.44, 2.17]}>
          <boxGeometry args={[1.3, 0.22, 0.05]} />
          <meshStandardMaterial color="#050506" roughness={0.8} />
        </mesh>

        {/* headlights + taillights */}
        {[-1, 1].map((s) => (
          <React.Fragment key={`l${s}`}>
            <Headlight side={s} />
            <Taillight side={s} />
          </React.Fragment>
        ))}

        {/* quad exhausts */}
        {[-0.62, -0.38, 0.38, 0.62].map((z, i) => (
          <mesh key={`ex${i}`} position={[0, 0.34, z]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.05, 0.05, 0.14, 16]} />
            <meshStandardMaterial color="#8a8a90" metalness={1} roughness={0.3} />
          </mesh>
        ))}

        {/* active rear wing */}
        <group ref={wingRef} position={[0, 1.02, -2.0]}>
          <mesh position={[0, 0.12, 0]} castShadow>
            <boxGeometry args={[1.72, 0.04, 0.34]} />
            <meshStandardMaterial {...CARBON} />
          </mesh>
          {[-1, 1].map((s) => (
            <mesh key={`ws${s}`} position={[s * 0.7, 0, 0]}>
              <boxGeometry args={[0.05, 0.24, 0.1]} />
              <meshStandardMaterial {...CARBON} />
            </mesh>
          ))}
        </group>

        {/* mirrors */}
        {[-1, 1].map((s) => (
          <mesh key={`m${s}`} position={[s * 0.88, 0.95, 0.6]}>
            <boxGeometry args={[0.18, 0.07, 0.1]} />
            <meshStandardMaterial {...BODY_PAINT} />
          </mesh>
        ))}

        {/* wheels */}
        <Wheel x={-0.98} />
        <Wheel x={0.98} />
      </group>
    ),
    []
  );

  return (
    <group position={[0, -0.5, 0]} rotation={[0, Math.PI / 4, 0]}>
      {body}
    </group>
  );
}
