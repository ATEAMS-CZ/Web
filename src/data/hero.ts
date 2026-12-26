import data from './hero.json';

export interface HeroFigure {
  key: string;
  x: number;
  y: number;
  scale: number;
}

export const heroFigures: HeroFigure[] = data;
