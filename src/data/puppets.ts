import data from './puppets.json';

export type PuppetRole = 'base' | 'body' | 'cape' | 'head' | 'tail' | 'wag' | 'legL' | 'legR' | 'armL' | 'armR';

export interface PuppetLayer {
  role: PuppetRole;
  x: number;
  y: number;
}

export interface PuppetRig {
  width: number;
  height: number;
  lids: number;
  layers: PuppetLayer[];
}

export const PUPPET_GROUND = 10;

export const puppets = data as Record<string, PuppetRig>;
