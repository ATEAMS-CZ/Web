import {useMediaQuery} from '@chakra-ui/react';
import {RefObject, useEffect, useRef, useState} from 'react';
import {loadImage} from '../utils/loadImage';
import {useInView} from './useInView';

const WAVE_QUERY = '(min-width: 77.5em) and (hover: hover) and (prefers-reduced-motion: no-preference)';
const PRELOAD_MARGIN = '1000px 0px';

export const getWaveSource = (key: string) => `/assets/team/${key}/wave-60.webp`;

export const useWavePreload = (ref: RefObject<Element>, keys: string[]) => {
  const [canWave] = useMediaQuery(WAVE_QUERY);
  const isNear = useInView(ref, PRELOAD_MARGIN);
  const isEnabled = canWave && isNear;

  useEffect(() => {
    if (!isEnabled) return;
    let isCancelled = false;

    const preload = async () => {
      for (const key of keys) {
        if (isCancelled) return;
        await loadImage(getWaveSource(key)).catch(() => undefined);
      }
    };

    preload();

    return () => {
      isCancelled = true;
    };
  }, [isEnabled, keys]);
};

export const useWave = (src: string) => {
  const [canWave] = useMediaQuery(WAVE_QUERY);
  const [isPlaying, setIsPlaying] = useState(false);
  const isActive = useRef(false);

  const start = async () => {
    isActive.current = true;
    if (!canWave) return;

    try {
      const image = await loadImage(src);
      await image.decode();
      if (isActive.current) setIsPlaying(true);
    } catch {
      setIsPlaying(false);
    }
  };

  const stop = () => {
    isActive.current = false;
  };

  const finishLoop = () => {
    if (!isActive.current) setIsPlaying(false);
  };

  return {isWaving: canWave && isPlaying, start, stop, finishLoop};
};
