'use client';

import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment, ContactShadows } from '@react-three/drei';

export default function ViewerPage() {
  return (
    <div style={{ width: '100vw', height: '100vh', background: '#111' }}>
      <Canvas shadows camera={{ fov: 35, position: [0, 1.5, 4.5] }}>
        <Suspense fallback={null}>
          <Environment preset="studio" />
          <directionalLight position={[5, 8, 5]} intensity={1.5} castShadow />
          <mesh position={[0, 0.75, 0]} castShadow>
            <boxGeometry args={[1.2, 1.2, 1.2]} />
            <meshStandardMaterial color="#d97706" roughness={0.3} metalness={0.2} />
          </mesh>
          <ContactShadows opacity={0.45} scale={10} blur={2} far={4} />
        </Suspense>
        <OrbitControls enableDamping />
      </Canvas>
    </div>
  );
}
