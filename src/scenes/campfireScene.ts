import {team} from '../data/team';
import {loadImage} from '../utils/loadImage';
import {clamp, Context, easeOutBack, fill, fillSmooth, glide, random, snap} from '../utils/pixelCanvas';
import {shuffle} from '../utils/shuffle';
import {HOVER_MARGIN, HoverSceneLoader} from './hoverScene';

const TEXT_BOTTOM = 15;
const FLOOR = 40;
const DROP = 32;
const PLATFORM_WIDTH = 54;
const CHAIN_SPREAD = 8;
const FLAME_SPREAD = 4;
const FLAME_RATE = 10;
const SPARK_COUNT = 6;
const GLOW_LAYERS = 4;

const seats = [
  {x: -22, legShift: 4, armX: 7, isFlipped: false},
  {x: 14, legShift: -4, armX: -1, isFlipped: true},
];

const flames = [
  {color: '#ff6a1a', height: 1},
  {color: '#ffb03a', height: 0.65},
  {color: '#fff0a0', height: 0.3},
];

const drawGlow = (context: Context, center: number, y: number, strength: number) => {
  for (let layer = GLOW_LAYERS; layer > 0; layer--) {
    const radiusX = 30 * layer / GLOW_LAYERS;
    const radiusY = 16 * layer / GLOW_LAYERS;
    context.globalAlpha = strength / 3;

    for (let row = -radiusY; row < radiusY; row += 2) {
      const reach = Math.sqrt(Math.max(0, 1 - (row / radiusY) ** 2)) * radiusX;
      fill(context, '#ff9a3a', center - reach, y + row, reach * 2, 2);
    }
  }
};

const drawPlatform = (context: Context, center: number, floor: number) => {
  [-CHAIN_SPREAD, CHAIN_SPREAD - 1].forEach((shift) => {
    for (let y = floor; y > TEXT_BOTTOM - DROP; y -= 3) {
      fill(context, '#8d8494', center + shift, y - 2, 1, 2);
      fill(context, '#4a424f', center + shift, y - 3, 1, 1);
    }
  });

  const left = center - PLATFORM_WIDTH / 2;
  fill(context, '#1a0608', left, floor, PLATFORM_WIDTH, 5);
  fill(context, '#b3302c', left + 1, floor, PLATFORM_WIDTH - 2, 1);
  fill(context, '#6d2426', left + 1, floor + 1, PLATFORM_WIDTH - 2, 3);
  for (let index = 0; index < PLATFORM_WIDTH / 3; index++) {
    fill(context, random(index) > 0.5 ? '#8a3230' : '#521a1c', left + 1 + random(index + 40) * (PLATFORM_WIDTH - 4), floor + 1 + Math.floor(random(index + 80) * 3), 2, 1);
  }
};

const drawCamper = (context: Context, sprite: HTMLImageElement, center: number, floor: number, time: number, seat: typeof seats[number]) => {
  const x = center + seat.x;
  const y = floor - 15;
  const nod = snap(clamp(Math.sin(time * 2.4 + seat.x) * 2 - 0.7));
  const lift = snap(0.5 - Math.cos((time * 2 + seat.x) * Math.PI) / 2);

  context.drawImage(sprite, 8, 0, 8, 6, x, y + 8, 8, 6);
  context.drawImage(sprite, 8, 7, 8, 3, x + seat.legShift, y + 12, 8, 3);
  context.drawImage(sprite, 16, 0, 2, 5, x + seat.armX, y + 9 - lift, 2, 5);

  context.save();
  context.translate(seat.isFlipped ? x + 8 : x, y + nod);
  if (seat.isFlipped) context.scale(-1, 1);
  context.drawImage(sprite, 0, 0, 8, 8, 0, 0, 8, 8);
  context.restore();
};

const drawFire = (context: Context, center: number, floor: number, time: number) => {
  fill(context, '#4a2c18', center - 7, floor - 2, 14, 2);
  fill(context, '#6a4224', center - 5, floor - 4, 10, 2);
  fill(context, '#ff7a2a', center - 6, floor - 1, 2, 1);
  fill(context, '#ffb84a', center + 3, floor - 2, 2, 1);

  const flicker = Math.floor(time * FLAME_RATE);
  const blend = time * FLAME_RATE - flicker;
  for (let column = -FLAME_SPREAD; column <= FLAME_SPREAD; column++) {
    const strength = random(column + flicker * 7) * (1 - blend) + random(column + (flicker + 1) * 7) * blend;
    const height = (6 - Math.abs(column)) * 1.35 * (0.65 + strength * 0.6);
    flames.forEach((flame) => fillSmooth(context, flame.color, center + column, floor - 4 - height * flame.height, 1, height * flame.height));
  }
};

const drawSparks = (context: Context, center: number, floor: number, time: number, opacity: number) => {
  for (let index = 0; index < SPARK_COUNT; index++) {
    const age = (time * 0.7 + random(index)) % 1;
    const size = age < 0.4 ? 1 : 2;
    context.globalAlpha = (1 - age) * opacity * (age < 0.4 ? 1 : 0.5);
    fillSmooth(context, age < 0.4 ? '#ffb347' : '#9a8a8a', center + Math.sin(age * 7 + index) * 3, floor - 10 - age * 14, size, size);
  }
};

export const loadCampfireScene: HoverSceneLoader = async () => {
  const sprites = await Promise.all(team.map(({key}) => loadImage(`/assets/team/${key}/camper.webp`)));
  let campers = sprites;

  return {
    restart: () => {
      campers = shuffle(sprites);
    },
    draw: (context, {time, progress, width}) => {
      const center = Math.round(width / 2);
      const drop = -DROP * (1 - easeOutBack(progress));
      const opacity = clamp(progress * 2);

      context.save();
      context.beginPath();
      context.rect(-HOVER_MARGIN.x, TEXT_BOTTOM, width + 2 * HOVER_MARGIN.x, FLOOR + HOVER_MARGIN.bottom);
      context.clip();

      glide(context, 0, drop, () => {
        drawGlow(context, center, FLOOR - 8, opacity * (0.3 + 0.07 * Math.sin(time * 9)));
        context.globalAlpha = opacity;
        drawPlatform(context, center, FLOOR);
        seats.forEach((seat, index) => drawCamper(context, campers[index], center, FLOOR, time, seat));
        drawFire(context, center, FLOOR, time);
        drawSparks(context, center, FLOOR, time, opacity);
      });
      context.restore();
    },
  };
};
