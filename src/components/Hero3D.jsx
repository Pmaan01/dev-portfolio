import React, { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, Grid, MeshDistortMaterial } from "@react-three/drei";
import * as THREE from "three";

const ACCENT = "#d8a44c";
const ACCENT_BRIGHT = "#f3cb7f";
const BG = "#06060a";

function MainShape() {
  const meshRef = useRef();
  const groupRef = useRef();
  const pointer = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handleMove = (e) => {
      pointer.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.current.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("pointermove", handleMove);
    return () => window.removeEventListener("pointermove", handleMove);
  }, []);

  useFrame((_, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.18;
      meshRef.current.rotation.x += delta * 0.06;
    }
    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        pointer.current.x * 0.3,
        0.04,
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        -pointer.current.y * 0.2,
        0.04,
      );
    }
  });

  return (
    <group ref={groupRef}>
      <mesh ref={meshRef}>
        <icosahedronGeometry args={[1.05, 1]} />
        <MeshDistortMaterial
          color={ACCENT}
          metalness={0.78}
          roughness={0.22}
          distort={0.35}
          speed={1.2}
          emissive={ACCENT}
          emissiveIntensity={0.06}
        />
      </mesh>
    </group>
  );
}

function Satellites() {
  const positions = useMemo(
    () => [
      [2.7, 1.1, -1],
      [-2.9, -0.5, -0.6],
      [1.9, -1.9, 0.5],
      [-2.3, 1.7, 0.9],
      [0.2, 2.4, -1.4],
    ],
    [],
  );

  return positions.map((p, i) => (
    <Float
      key={i}
      speed={1 + i * 0.18}
      rotationIntensity={1.1}
      floatIntensity={1.6}
    >
      <mesh position={p}>
        <icosahedronGeometry args={[0.1 + (i % 2) * 0.06, 0]} />
        <meshStandardMaterial
          color={ACCENT_BRIGHT}
          wireframe
          transparent
          opacity={0.45}
        />
      </mesh>
    </Float>
  ));
}

function Rig() {
  const { camera } = useThree();
  useFrame(() => {
    camera.lookAt(0, 0, 0);
  });
  return null;
}

function Scene({ shiftX }) {
  return (
    <>
      <color attach="background" args={[BG]} />
      <fog attach="fog" args={[BG, 5, 13]} />
      <ambientLight intensity={0.55} />
      <pointLight position={[4, 4, 4]} intensity={1.7} color={ACCENT_BRIGHT} />
      <pointLight position={[-5, -3, -4]} intensity={0.5} color="#6f8fff" />
      <Rig />
      <group position={[shiftX, 0, 0]}>
        <MainShape />
        <Satellites />
      </group>
      <Grid
        position={[0, -2.4, 0]}
        args={[20, 20]}
        cellColor={ACCENT}
        sectionColor={ACCENT}
        cellThickness={0.3}
        sectionThickness={0.5}
        fadeDistance={11}
        fadeStrength={1.4}
        infiniteGrid
        cellSize={0.6}
        sectionSize={3}
      />
    </>
  );
}

export default function Hero3D({ className = "" }) {
  const prefersReduced = useMemo(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    [],
  );

  const [shiftX, setShiftX] = useState(0);
  useEffect(() => {
    const update = () => setShiftX(window.innerWidth > 900 ? 1.7 : 0);
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  if (prefersReduced) return null;

  return (
    <div className={`hero3d-canvas ${className}`} aria-hidden="true">
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 6], fov: 42 }}
        gl={{ antialias: true, alpha: true }}
      >
        <Suspense fallback={null}>
          <Scene shiftX={shiftX} />
        </Suspense>
      </Canvas>
    </div>
  );
}
