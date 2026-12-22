import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment, ContactShadows, useGLTF } from '@react-three/drei';
import { WEBWEB_ENGINE_DEFAULTS } from './engineConfig';
import { DEFAULT_STUDIO_LIGHTING } from '../lighting/lightingConfig';
import { DEFAULT_CAMERA_CONFIG } from '../camera/cameraConfig';

function Model({ url }: { url: string }) {
  const { scene } = useGLTF(url);
  return <primitive object={scene} />;
}

export interface ProductViewerProps {
  modelUrl: string;
  className?: string;
}

export function ProductViewer({ modelUrl, className }: ProductViewerProps) {
  return (
    <div className={className} style={{ width: '100%', height: '100%' }}>
      <Canvas
        dpr={WEBWEB_ENGINE_DEFAULTS.dpr}
        shadows={WEBWEB_ENGINE_DEFAULTS.shadows}
        camera={{
          fov: DEFAULT_CAMERA_CONFIG.fov,
          position: DEFAULT_CAMERA_CONFIG.position,
        }}
        gl={{
          antialias: WEBWEB_ENGINE_DEFAULTS.antialias,
          toneMapping: WEBWEB_ENGINE_DEFAULTS.toneMapping,
          toneMappingExposure: WEBWEB_ENGINE_DEFAULTS.toneMappingExposure,
        }}
      >
        <Suspense fallback={null}>
          <Environment
            preset={DEFAULT_STUDIO_LIGHTING.environmentPreset}
            environmentIntensity={DEFAULT_STUDIO_LIGHTING.environmentIntensity}
          />
          <directionalLight
            position={[5, 8, 5]}
            intensity={DEFAULT_STUDIO_LIGHTING.keyLightIntensity}
            castShadow
            shadow-mapSize={[
              DEFAULT_STUDIO_LIGHTING.shadowMapSize,
              DEFAULT_STUDIO_LIGHTING.shadowMapSize,
            ]}
          />
          <directionalLight
            position={[-5, 3, -5]}
            intensity={DEFAULT_STUDIO_LIGHTING.fillLightIntensity}
          />
          <Model url={modelUrl} />
          <ContactShadows opacity={0.45} scale={10} blur={2} far={4} />
        </Suspense>
        <OrbitControls
          enableDamping={DEFAULT_CAMERA_CONFIG.enableDamping}
          dampingFactor={DEFAULT_CAMERA_CONFIG.dampingFactor}
          minDistance={DEFAULT_CAMERA_CONFIG.minDistance}
          maxDistance={DEFAULT_CAMERA_CONFIG.maxDistance}
        />
      </Canvas>
    </div>
  );
}
