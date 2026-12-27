import {Context, DENSITY, fill, fillSmooth, glide, random} from '../utils/pixelCanvas';

export const SCENE_HEIGHT = 22;
export const SCENE_PADDING = 10;

export interface SceneState {
  time: number;
  travel: number;
  embers: number;
}

const CORNER = [5, 3, 2, 1, 1];
const LAVA_DEPTH = 6;
const LAVA_FRAMES = 20;
const LAVA_RATE = 8;
const BLOCK = 16;
const STRIDER_WIDTH = 11;
const STRIDE_RATE = 0.72 * Math.PI;
const EMBER_LIFETIME = 2.2;
const EMBER_COLORS = ['#ffb347', '#ff7a1f', '#ffe08a'];
const SKY = ['#14040c', '#18060d', '#1d070f', '#220810', '#280a12', '#2e0b14', '#340c16', '#3b0d18', '#430e1a', '#4a0f1c', '#4a0f1c'];

const FOREST = [
  {gap: 15, speed: 0.55, top: 5, trunk: '#200810', leaves: '#3a0a16', hasLights: false},
  {gap: 21, speed: 1.25, top: 3, trunk: '#2c0912', leaves: '#6a0f1c', hasLights: true},
];

const wrap = (value: number, length: number) => ((value % length) + length) % length;

const getDepths = (width: number) => {
  const isInside = (x: number, y: number) => {
    const row = Math.min(y, SCENE_HEIGHT - 1 - y);
    const column = Math.min(x, width - 1 - x);
    return row >= 0 && column >= (CORNER[row] ?? 0);
  };
  const hasMargin = (x: number, y: number, margin: number) => [-margin, margin].every((shift) =>
    isInside(x + shift, y) && isInside(x, y + shift));

  return Array.from({length: width * SCENE_HEIGHT}, (_, index) => {
    const x = index % width;
    const y = Math.floor(index / width);
    return [0, 1, 2].filter((margin) => hasMargin(x, y, margin)).length;
  });
};

const createLayer = (width: number, getColor: (x: number, y: number, index: number) => string | undefined) => {
  const layer = document.createElement('canvas');
  layer.width = width;
  layer.height = SCENE_HEIGHT;
  const context = layer.getContext('2d');

  for (let index = 0; index < width * SCENE_HEIGHT; index++) {
    const x = index % width;
    const y = Math.floor(index / width);
    const color = getColor(x, y, index);
    if (context && color) fill(context, color, x, y, 1, 1);
  }

  return layer;
};

const drawForest = (context: Context, width: number, travel: number) => {
  FOREST.forEach(({gap, speed, top, trunk, leaves, hasLights}) => {
    const count = Math.ceil(width / gap) + 2;

    for (let index = 0; index < count; index++) {
      const x = wrap(index * gap - travel * speed, count * gap) - gap;
      const y = top + Math.round(random(index) * 4);

      glide(context, x, y, () => {
        fill(context, trunk, 3, 0, hasLights ? 3 : 2, SCENE_HEIGHT);
        fill(context, leaves, -1, 0, 11, 3);
        fill(context, leaves, 1, -2, 7, 2);
        if (!hasLights) return;

        fill(context, '#ffb84a', 1, 1, 2, 1);
        fill(context, leaves, -1, 3, 1, 2);
        fill(context, leaves, 8, 3, 1, 3);
      });
    }
  });
};

const drawLava = (context: Context, width: number, lava: HTMLImageElement, {time, travel}: SceneState) => {
  const top = SCENE_HEIGHT - LAVA_DEPTH;
  const cycle = 2 * LAVA_FRAMES - 2;
  const position = time * LAVA_RATE;
  const drawFrame = (index: number, opacity: number) => {
    const step = index % cycle;
    const frame = step < LAVA_FRAMES ? step : cycle - step;

    context.globalAlpha = opacity;
    for (let x = 0; x < width + BLOCK; x += BLOCK) {
      context.drawImage(lava, frame * BLOCK, 0, BLOCK, LAVA_DEPTH, x, 0, BLOCK, LAVA_DEPTH);
    }
    context.globalAlpha = 1;
  };

  glide(context, -wrap(travel * 1.7, BLOCK), top, () => {
    drawFrame(Math.floor(position), 1);
    drawFrame(Math.floor(position) + 1, position % 1);
  });
  fill(context, '#ffd56a', 0, top, width, 1);
};

const drawStrider = (context: Context, width: number, travel: number) => {
  const x = wrap(travel, width + 30) - 16;
  const stride = Math.sin(travel * STRIDE_RATE);
  const y = SCENE_HEIGHT - 16;

  glide(context, x + stride, y, () => fill(context, '#5a3a3a', 2, 6, 2, 6));
  glide(context, x - stride, y, () => fill(context, '#4a2d2f', 7, 6, 2, 6));
  glide(context, x, y - Math.abs(stride), () => {
    fill(context, '#d8443a', 0, 0, STRIDER_WIDTH, 8);
    fill(context, '#f0685a', 0, 0, STRIDER_WIDTH, 2);
    fill(context, '#ffffff', 7, 3, 1, 1);
    fill(context, '#ffffff', 10, 3, 1, 1);
    fill(context, '#5c1512', 7, 6, 4, 1);
    fill(context, '#e0b0a0', -1, 2, 1, 1);
    fill(context, '#e0b0a0', -2, 1, 1, 1);
  });
};

const drawEmbers = (context: Context, width: number, {time, embers}: SceneState) => {
  for (let index = 0; index < embers; index++) {
    const age = time / EMBER_LIFETIME + random(index);
    const cycle = Math.floor(age);
    const progress = age - cycle;
    if (progress > 0.92) continue;

    const seed = index * 13 + cycle * 7;
    const x = 3 + random(seed) * (width - 6) + Math.sin(progress * 6 + index) * 2;
    const y = SCENE_HEIGHT - LAVA_DEPTH - progress * 21;
    const size = random(seed + 1) > 0.6 && progress < 0.5 ? 2 : 1;
    fillSmooth(context, EMBER_COLORS[Math.floor(random(seed + 2) * EMBER_COLORS.length)], x, y, size, size);
  }
};

export const createStriderScene = (context: Context, width: number, lava: HTMLImageElement) => {
  const depths = getDepths(width);
  const outside = createLayer(width, (x, y, index) => depths[index] === 0 ? '#000000' : undefined);
  const border = createLayer(width, (x, y, index) => {
    if (depths[index] === 1) return '#160205';
    if (depths[index] === 2) return x / width + y / SCENE_HEIGHT < 1 ? '#c8473f' : '#6d1a1d';
    return undefined;
  });

  return (state: SceneState) => {
    context.setTransform(DENSITY, 0, 0, DENSITY, 0, 0);
    context.clearRect(0, 0, context.canvas.width, context.canvas.height);
    context.imageSmoothingEnabled = false;
    context.translate(SCENE_PADDING, SCENE_PADDING);

    context.save();
    context.beginPath();
    context.rect(0, 0, width, SCENE_HEIGHT);
    context.clip();
    SKY.forEach((color, index) => fill(context, color, 0, index * 2, width, 2));
    drawForest(context, width, state.travel);
    drawLava(context, width, lava, state);
    drawStrider(context, width, state.travel);
    context.globalCompositeOperation = 'destination-out';
    context.drawImage(outside, 0, 0);
    context.restore();

    context.drawImage(border, 0, 0);
    drawEmbers(context, width, state);
  };
};
