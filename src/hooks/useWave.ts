import {useMediaQuery} from '@chakra-ui/react';
import {useRef, useState} from 'react';

const WAVE_QUERY = '(min-width: 77.5em) and (hover: hover) and (prefers-reduced-motion: no-preference)';

export const useWave = (src: string) => {
  const [canWave] = useMediaQuery(WAVE_QUERY);
  const [isPlaying, setIsPlaying] = useState(false);
  const isActive = useRef(false);

  const start = async () => {
    isActive.current = true;
    if (!canWave) return;

    const image = new Image();
    image.src = src;

    try {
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
