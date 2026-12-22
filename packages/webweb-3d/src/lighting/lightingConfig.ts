export interface StudioLightingConfig {
  environmentPreset: 'studio' | 'city' | 'apartment' | 'warehouse';
  environmentIntensity: number;
  keyLightIntensity: number;
  fillLightIntensity: number;
  shadowMapSize: number;
}

export const DEFAULT_STUDIO_LIGHTING: StudioLightingConfig = {
  environmentPreset: 'studio',
  environmentIntensity: 0.85,
  keyLightIntensity: 1.5,
  fillLightIntensity: 0.4,
  shadowMapSize: 2048,
};
