import data from './lava.json';

export interface LavaFall {
  left: number;
  top: number;
  width: number;
  height: number;
  tileWidth: number;
  tileHeight: number;
  offset: number;
}

export type LavaScene = 'hero' | 'cave' | 'footer';

export const lavaFalls = data as Record<LavaScene, LavaFall[]>;
