import data from './mobs.json';

export interface MobPlacement {
  name: string;
  x: number;
  y: number;
  scale: number;
  flip: boolean;
}

export type MobScene = 'servers' | 'mobile' | 'footer';

export const floors: Record<MobScene, number[]> = {
  servers: [823, 1141],
  mobile: [1170],
  footer: [240],
};

export const mobs = data as Record<MobScene, MobPlacement[]>;
