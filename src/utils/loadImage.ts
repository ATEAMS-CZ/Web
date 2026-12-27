const images = new Map<string, Promise<HTMLImageElement>>();

export const loadImage = (src: string) => {
  const cached = images.get(src);
  if (cached) return cached;

  const request = new Promise<HTMLImageElement>((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => {
      images.delete(src);
      reject(new Error(`Failed to load ${src}`));
    };
    image.src = src;
  });
  images.set(src, request);

  return request;
};
