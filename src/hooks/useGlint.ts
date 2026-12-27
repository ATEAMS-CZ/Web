import {RefObject, useEffect} from 'react';
import {loadImage} from '../utils/loadImage';

const TEXTURE_URL = '/assets/textures/glint.webp';
const TEXTURE_ZOOM = 4;
const TILT = -10;
const PERIOD_X = 27500;
const PERIOD_Y = 7500;
const TINT = '#d3bdf7';

const drawItem = (item: HTMLImageElement, size: number) => {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;

  const scale = size / Math.max(item.naturalWidth, item.naturalHeight);
  const width = item.naturalWidth * scale;
  const height = item.naturalHeight * scale;
  canvas.getContext('2d')?.drawImage(item, (size - width) / 2, (size - height) / 2, width, height);

  return canvas;
};

export const useGlint = (ref: RefObject<HTMLCanvasElement>, src: string, isActive: boolean) => {
  useEffect(() => {
    const canvas = ref.current;
    const context = canvas?.getContext('2d');
    if (!isActive || !canvas || !context) return;

    let frame = 0;
    let isCancelled = false;

    const start = async () => {
      const [item, texture] = await Promise.all([loadImage(src), loadImage(TEXTURE_URL)]);
      if (isCancelled) return;

      const size = Math.round(canvas.clientWidth * window.devicePixelRatio);
      const shape = drawItem(item, size);
      const light = document.createElement('canvas');
      const lightContext = light.getContext('2d');
      const pattern = lightContext?.createPattern(texture, 'repeat');
      if (!lightContext || !pattern) return;

      canvas.width = canvas.height = light.width = light.height = size;
      const tile = size * TEXTURE_ZOOM;
      const isStill = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      const draw = (time: number) => {
        const scale = tile / texture.naturalWidth;
        const reach = texture.naturalWidth * 2;

        lightContext.globalCompositeOperation = 'source-over';
        lightContext.rotate(TILT * Math.PI / 180);
        lightContext.translate(-(time % PERIOD_X) / PERIOD_X * tile, (time % PERIOD_Y) / PERIOD_Y * tile);
        lightContext.scale(scale, scale);
        lightContext.fillStyle = pattern;
        lightContext.fillRect(-reach, -reach, reach * 2, reach * 2);
        lightContext.setTransform(1, 0, 0, 1, 0, 0);
        lightContext.globalCompositeOperation = 'destination-in';
        lightContext.drawImage(shape, 0, 0);

        context.globalCompositeOperation = 'copy';
        context.drawImage(shape, 0, 0);
        context.globalCompositeOperation = 'multiply';
        context.fillStyle = TINT;
        context.fillRect(0, 0, size, size);
        context.globalCompositeOperation = 'destination-in';
        context.drawImage(shape, 0, 0);
        context.globalCompositeOperation = 'lighter';
        context.drawImage(light, 0, 0);

        if (!isStill) frame = window.requestAnimationFrame(draw);
      };

      draw(performance.now());
    };

    start().catch(() => undefined);

    return () => {
      isCancelled = true;
      window.cancelAnimationFrame(frame);
    };
  }, [ref, src, isActive]);
};
