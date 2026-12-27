export interface Drip {
  x: number;
  from: number;
  to: number;
}

export type DripScene = 'servers' | 'mobile' | 'cave' | 'footer';

export const drips: Record<DripScene, Drip[]> = {
  servers: [
    {x: -600, from: 556, to: 826},
    {x: 480, from: 578, to: 826},
    {x: 670, from: 578, to: 826},
    {x: -290, from: 960, to: 1160},
    {x: 322, from: 960, to: 1170},
  ],
  mobile: [
    {x: -305, from: 881, to: 1170},
    {x: -355, from: 1363, to: 1640},
    {x: 373, from: 1843, to: 2110},
    {x: 308, from: 2324, to: 2580},
  ],
  cave: [
    {x: -270, from: 92, to: 430},
    {x: 120, from: 92, to: 426},
    {x: 470, from: 84, to: 432},
  ],
  footer: [
    {x: -750, from: 98, to: 246},
    {x: -460, from: 100, to: 250},
    {x: -100, from: 98, to: 246},
    {x: 380, from: 98, to: 252},
    {x: 820, from: 98, to: 246},
  ],
};
