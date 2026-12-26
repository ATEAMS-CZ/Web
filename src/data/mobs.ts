import data from './mobs.json';

export interface MobPlacement {
  name: string;
  x: number;
  y: number;
  scale: number;
  flip: boolean;
}

export type MobScene = 'servers' | 'mobile' | 'footer';

export const mobs = data as Record<MobScene, MobPlacement[]>;
