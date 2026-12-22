export type PBRMaterialType = 'wood' | 'fabric' | 'metal' | 'glass' | 'stone';

export interface PBRMaterialConfig {
  type: PBRMaterialType;
  roughness: number;
  metalness: number;
  envMapIntensity: number;
}

export const PBR_PRESETS: Record<PBRMaterialType, PBRMaterialConfig> = {
  wood: { type: 'wood', roughness: 0.65, metalness: 0.0, envMapIntensity: 0.8 },
  fabric: { type: 'fabric', roughness: 0.9, metalness: 0.0, envMapIntensity: 0.5 },
  metal: { type: 'metal', roughness: 0.25, metalness: 1.0, envMapIntensity: 1.2 },
  glass: { type: 'glass', roughness: 0.05, metalness: 0.1, envMapIntensity: 1.5 },
  stone: { type: 'stone', roughness: 0.75, metalness: 0.0, envMapIntensity: 0.7 },
};
