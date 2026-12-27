import {Box, BoxProps, keyframes} from '@chakra-ui/react';
import React from 'react';

const SIZE = 30;
const FLOAT_PERIOD = 3.6;
const PAUSE = 7 * FLOAT_PERIOD;
const CYCLE = 2 * PAUSE;
const CHIN = 57;
const DROP_SHIFT = 5.6;

const eyes = [
  {x: 31, y: 26, phase: 0},
  {x: 57, y: 26, phase: PAUSE},
];

const at = (seconds: number) => `${(seconds / CYCLE * 100).toFixed(3)}%`;

const APPEAR = at(3.6);
const GROWN = at(4.2);
const DETACH = at(5.62);
const DETACHED = at(5.63);
const LAND = at(6.3);
const LANDED = at(6.31);
const SPLASHED = at(6.65);
const DRIED = at(7);

const slide = keyframes`
  0%, ${APPEAR} {
    transform: scale(0);
    opacity: 1;
  }
  ${GROWN} {
    transform: scale(1);
    animation-timing-function: ease-in;
  }
  ${DETACH} {
    transform: translateY(var(--chin));
    opacity: 1;
  }
  ${DETACHED}, 100% {
    transform: translateY(var(--chin));
    opacity: 0;
  }
`;

const fall = keyframes`
  0%, ${DETACH} {
    transform: none;
    opacity: 0;
  }
  ${DETACHED} {
    transform: none;
    opacity: 1;
    animation-timing-function: cubic-bezier(.5, 0, .9, .7);
  }
  ${LAND} {
    transform: translateY(var(--floor));
    opacity: 1;
  }
  ${LANDED}, 100% {
    transform: translateY(var(--floor));
    opacity: 0;
  }
`;

const splash = keyframes`
  0%, ${LAND} {
    opacity: 0;
  }
  ${LANDED}, ${SPLASHED} {
    opacity: 1;
  }
  ${DRIED}, 100% {
    opacity: 0;
  }
`;

const texture: BoxProps = {
  position: 'absolute',
  left: `-${SIZE / 2}px`,
  boxSize: `${SIZE}px`,
  backgroundImage: 'url(/assets/textures/tear.webp)',
  backgroundSize: '200% 100%',
  opacity: 0,
  sx: {imageRendering: 'pixelated'},
};

interface GhastTearsProps {
  height: number;
  index: number;
  floatDelay: number;
}

interface FallingTearsProps extends GhastTearsProps {
  floor: number;
}

const getTiming = (index: number, floatDelay: number, phase: number) => {
  const stagger = (index * 2 % 7) * FLOAT_PERIOD;
  return `${CYCLE}s linear -${floatDelay + stagger + phase}s infinite`;
};

export const SlidingTears = ({height, index, floatDelay}: GhastTearsProps) => (
  <>
    {eyes.map(({x, y, phase}) => (
      <Box
        key={x}
        position={'absolute'}
        left={`${x}%`}
        top={`${y}%`}
        sx={{'--chin': `calc(${height * (CHIN - y) / 100} * var(--unit))`}}
      >
        <Box {...texture} top={0} transformOrigin={'50% 0'} animation={`${slide} ${getTiming(index, floatDelay, phase)}`} />
      </Box>
    ))}
  </>
);

export const FallingTears = ({height, floor, index, floatDelay}: FallingTearsProps) => {
  const start = height * (CHIN + DROP_SHIFT) / 100;

  return (
    <>
      {eyes.map(({x, phase}) => (
        <Box
          key={x}
          position={'absolute'}
          left={`${x}%`}
          top={`calc(${start} * var(--unit))`}
          height={`calc(${floor - start} * var(--unit))`}
          sx={{'--floor': `calc(${floor - start} * var(--unit) - ${SIZE * 0.44}px)`}}
        >
          <Box {...texture} top={0} animation={`${fall} ${getTiming(index, floatDelay, phase)}`} />
          <Box {...texture} bottom={`-${SIZE / 2}px`} backgroundPosition={'100% 0'} animation={`${splash} ${getTiming(index, floatDelay, phase)}`} />
        </Box>
      ))}
    </>
  );
};
