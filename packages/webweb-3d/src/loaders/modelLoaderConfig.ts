export interface ModelLoadOptions {
  url: string;
  useDraco?: boolean;
  dracoDecoderPath?: string;
  castShadow?: boolean;
  receiveShadow?: boolean;
}

export const DEFAULT_MODEL_LOAD_OPTIONS: Omit<ModelLoadOptions, 'url'> = {
  useDraco: true,
  dracoDecoderPath: 'https://www.gstatic.com/draco/versioned/decoders/1.5.7/',
  castShadow: true,
  receiveShadow: true,
};
