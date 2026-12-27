export type Context = CanvasRenderingContext2D;

export const PIXEL_SIZE = 2;

export const DENSITY = PIXEL_SIZE * Math.ceil(window.devicePixelRatio);

export const clamp = (value: number) => Math.max(0, Math.min(1, value));

export const easeOut = (value: number) => 1 - (1 - clamp(value)) ** 3;

export const easeOutBack = (value: number) => {
  const shifted = clamp(value) - 1;
  return 1 + 2.7 * shifted ** 3 + 1.7 * shifted ** 2;
};

export const random = (seed: number) => {
  const value = Math.sin(seed * 127.1 + 3.7) * 43758.5453;
  return value - Math.floor(value);
};

export const fill = (context: Context, color: string, x: number, y: number, width: number, height: number) => {
  context.fillStyle = color;
  context.fillRect(Math.round(x), Math.round(y), Math.round(width), Math.round(height));
};

export const snap = (value: number) => Math.round(value * DENSITY) / DENSITY;

export const glide = (context: Context, x: number, y: number, draw: () => void) => {
  context.save();
  context.translate(snap(x), snap(y));
  draw();
  context.restore();
};

export const fillSmooth = (context: Context, color: string, x: number, y: number, width: number, height: number) => {
  context.fillStyle = color;
  context.fillRect(snap(x), snap(y), snap(width), snap(height));
};

export const shrinkImage = (image: HTMLImageElement, size: number) => {
  let source: CanvasImageSource = image;
  let {naturalWidth: width, naturalHeight: height} = image;

  const resize = (nextWidth: number, nextHeight: number) => {
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(nextWidth));
    canvas.height = Math.max(1, Math.round(nextHeight));
    const context = canvas.getContext('2d');
    if (context) context.imageSmoothingQuality = 'high';
    context?.drawImage(source, 0, 0, canvas.width, canvas.height);
    source = canvas;
    ({width, height} = canvas);
  };

  while (Math.max(width, height) > size * 2) resize(width / 2, height / 2);
  const scale = size / Math.max(width, height);
  resize(width * scale, height * scale);

  return source as unknown as HTMLCanvasElement;
};
