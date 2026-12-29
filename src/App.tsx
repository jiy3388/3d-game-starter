import { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { ContactShadows, Grid, OrbitControls } from '@react-three/drei';
import type { Mesh } from 'three';

const COLORS = ['#38bdf8', '#f472b6', '#34d399', '#fbbf24', '#a78bfa'];

function InteractiveCube() {
  const meshRef = useRef<Mesh>(null);
  const [colorIndex, setColorIndex] = useState(0);
  const [hovered, setHovered] = useState(false);

  useFrame((state, delta) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.y += delta * 0.7;
    meshRef.current.rotation.x += delta * 0.35;
    meshRef.current.position.y = 1.2 + Math.sin(state.clock.elapsedTime * 2) * 0.2;
  });

  return (
    <mesh
      ref={meshRef}
      position={[0, 1.2, 0]}
      scale={hovered ? 1.12 : 1}
      castShadow
      onClick={() => setColorIndex((prev) => (prev + 1) % COLORS.length)}
      onPointerOver={() => {
        setHovered(true);
        document.body.style.cursor = 'pointer';
      }}
      onPointerOut={() => {
        setHovered(false);
        document.body.style.cursor = 'auto';
      }}
    >
      <boxGeometry args={[1.4, 1.4, 1.4]} />
      <meshStandardMaterial color={COLORS[colorIndex]} roughness={0.3} metalness={0.2} />
    </mesh>
  );
}

export default function App() {
  return (
    <>
      <div className="hud">
        <h1>jiy3388 3D Games</h1>
        <p>
          드래그: 카메라 회전 · 휠: 확대/축소 · 큐브 클릭: 색상 변경
        </p>
      </div>

      <Canvas shadows camera={{ position: [4.5, 3.8, 5.5], fov: 50 }}>
        <color attach="background" args={['#0f172a']} />
        <ambientLight intensity={0.6} />
        <directionalLight position={[6, 10, 6]} intensity={1.4} castShadow />

        <InteractiveCube />

        <Grid
          position={[0, 0, 0]}
          args={[20, 20]}
          cellSize={1}
          cellThickness={0.6}
          cellColor="#334155"
          sectionSize={5}
          sectionThickness={1}
          sectionColor="#475569"
          fadeDistance={25}
        />
        <ContactShadows position={[0, 0.01, 0]} opacity={0.45} scale={10} blur={2} />

        <OrbitControls makeDefault maxPolarAngle={Math.PI / 2 - 0.05} />
      </Canvas>
    </>
  );
}
