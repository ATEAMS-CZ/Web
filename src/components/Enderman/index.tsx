import {Box, keyframes} from '@chakra-ui/react';
import React, {useEffect, useRef, useState} from 'react';
import {PORTAL_COLORS} from '../../constants/particles';
import {Particles} from '../Particles';

const WIDTH = 112;
const HEIGHT = 232;
const GROUND_OFFSET = 10;
const STARE_DURATION = 450;
const TELEPORT_DURATION = 220;

const spots = [
  {x: -64, y: 190},
  {x: -262, y: 1141},
  {x: 290, y: 320},
  {x: 535, y: 823},
];

const shake = keyframes`
  0%, 100% {
    transform: translateX(-2px);
  }
  50% {
    transform: translateX(2px);
  }
`;

type Mood = 'calm' | 'angry' | 'gone';

export const Enderman = () => {
  const [spot, setSpot] = useState(0);
  const [mood, setMood] = useState<Mood>('calm');
  const timer = useRef<number>();

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const teleport = () => {
    if (mood !== 'calm') return;

    setMood('angry');
    timer.current = window.setTimeout(() => {
      setMood('gone');
      timer.current = window.setTimeout(() => {
        setSpot((current) => (current + 1) % spots.length);
        setMood('calm');
      }, TELEPORT_DURATION);
    }, STARE_DURATION);
  };

  const {x, y} = spots[spot];

  return (
    <Box
      display={{base: 'none', md: 'block'}}
      position={'absolute'}
      left={`calc(50% + ${x - WIDTH / 2} * var(--unit))`}
      top={`calc(${y + GROUND_OFFSET - HEIGHT} * var(--unit))`}
      width={`calc(${WIDTH} * var(--unit))`}
      height={`calc(${HEIGHT} * var(--unit))`}
      aria-hidden
      onPointerEnter={teleport}
    >
      <Box
        height={'100%'}
        transition={`transform ${TELEPORT_DURATION}ms ease-in, opacity ${TELEPORT_DURATION}ms ease-in`}
        transform={mood === 'gone' ? 'scale(.1, 1.15)' : undefined}
        opacity={mood === 'gone' ? 0 : 1}
      >
        <Box
          height={'100%'}
          backgroundImage={'url(/assets/mobs/enderman.webp)'}
          backgroundSize={'200% 100%'}
          backgroundPosition={mood === 'calm' ? '0 0' : '100% 0'}
          animation={mood === 'angry' ? `${shake} .08s linear infinite` : undefined}
        />
      </Box>
      <Particles inset={'20% 20% 5%'} colors={PORTAL_COLORS} count={12} distance={40} drift={50} />
    </Box>
  );
};
