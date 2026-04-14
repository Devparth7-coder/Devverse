import { Float, Sparkles, Stars } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

function NeonCore() {
  const group = useRef();

  useFrame((state) => {
    const time = state.clock.elapsedTime;
    group.current.rotation.y = time * 0.22;
    group.current.rotation.x = Math.sin(time * 0.35) * 0.12;
    state.camera.position.x = Math.sin(time * 0.18) * 0.9;
    state.camera.position.y = 1.2 + Math.sin(time * 0.24) * 0.28;
    state.camera.lookAt(0, 0.2, 0);
  });

  return (
    <group ref={group}>
      <mesh>
        <icosahedronGeometry args={[1.4, 2]} />
        <meshStandardMaterial
          color="#071226"
          emissive="#00e5ff"
          emissiveIntensity={0.35}
          metalness={0.86}
          roughness={0.22}
          wireframe
        />
      </mesh>
      <mesh scale={0.64}>
        <octahedronGeometry args={[1.35, 0]} />
        <meshStandardMaterial color="#ff3df2" emissive="#ff3df2" emissiveIntensity={1.2} />
      </mesh>
    </group>
  );
}

function OrbitingShard({ radius, speed, offset, color, geometry = "box" }) {
  const mesh = useRef();

  useFrame((state) => {
    const time = state.clock.elapsedTime * speed + offset;
    mesh.current.position.set(
      Math.cos(time) * radius,
      Math.sin(time * 1.3) * 0.7,
      Math.sin(time) * radius
    );
    mesh.current.rotation.x += 0.008;
    mesh.current.rotation.y += 0.012;
  });

  return (
    <Float speed={2.6} rotationIntensity={1.4} floatIntensity={1.1}>
      <mesh ref={mesh}>
        {geometry === "sphere" ? <dodecahedronGeometry args={[0.34, 0]} /> : <boxGeometry args={[0.5, 0.5, 0.5]} />}
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.6} metalness={0.7} roughness={0.18} />
      </mesh>
    </Float>
  );
}

function ParticleField() {
  const points = useRef();
  const vertices = useMemo(() => {
    const temp = [];
    for (let index = 0; index < 900; index += 1) {
      temp.push((Math.random() - 0.5) * 24, (Math.random() - 0.5) * 12, (Math.random() - 0.5) * 20);
    }
    return new Float32Array(temp);
  }, []);

  useFrame((state) => {
    points.current.rotation.y = state.clock.elapsedTime * 0.018;
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={vertices.length / 3} array={vertices} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial color="#8cff9b" size={0.018} transparent opacity={0.6} blending={THREE.AdditiveBlending} />
    </points>
  );
}

export default function DevVerseScene() {
  return (
    <div className="absolute inset-0">
      <Canvas
        camera={{ position: [0, 1.2, 6.4], fov: 55 }}
        dpr={[1, 1.75]}
        gl={{ antialias: true, powerPreference: "high-performance", preserveDrawingBuffer: true }}
      >
        <color attach="background" args={["#05060f"]} />
        <fog attach="fog" args={["#05060f", 7, 18]} />
        <ambientLight intensity={0.55} />
        <pointLight position={[4, 5, 5]} color="#00e5ff" intensity={38} />
        <pointLight position={[-4, -1, 3]} color="#ff3df2" intensity={24} />
        <Stars radius={80} depth={40} count={1800} factor={4} fade speed={0.6} />
        <Sparkles count={120} scale={[9, 4, 9]} size={2.4} speed={0.55} color="#00e5ff" />
        <ParticleField />
        <NeonCore />
        <OrbitingShard radius={3.2} speed={0.52} offset={0} color="#00e5ff" />
        <OrbitingShard radius={4.15} speed={0.36} offset={2.1} color="#ff3df2" geometry="sphere" />
        <OrbitingShard radius={2.55} speed={0.7} offset={4.5} color="#8cff9b" />
      </Canvas>
    </div>
  );
}
