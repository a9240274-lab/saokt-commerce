export interface CameraConfig {
  fov: number;
  position: [number, number, number];
  minDistance: number;
  maxDistance: number;
  enableDamping: boolean;
  dampingFactor: number;
}

export const DEFAULT_CAMERA_CONFIG: CameraConfig = {
  fov: 35,
  position: [0, 1.2, 4.5],
  minDistance: 1.5,
  maxDistance: 10,
  enableDamping: true,
  dampingFactor: 0.05,
};
