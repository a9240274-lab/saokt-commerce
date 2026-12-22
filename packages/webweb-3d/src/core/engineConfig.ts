import * as THREE from 'three';

export interface EngineQualityConfig {
  dpr: [number, number];
  toneMapping: THREE.ToneMapping;
  toneMappingExposure: number;
  shadows: boolean;
  antialias: boolean;
}

export const WEBWEB_ENGINE_DEFAULTS: EngineQualityConfig = {
  dpr: [1, 2],
  toneMapping: THREE.ACESFilmicToneMapping,
  toneMappingExposure: 1.0,
  shadows: true,
  antialias: true,
};
