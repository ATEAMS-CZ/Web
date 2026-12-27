import {Box, BoxProps, keyframes} from '@chakra-ui/react';
import React from 'react';
import {EMBER_COLORS} from '../../constants/particles';
import {Drip, drips, DripScene} from '../../data/drips';

const SIZE = 28;
const DROP_BOTTOM = 0.44;
const CYCLE = 6.5;
const SPARKS = [-20, -9, 12, 22];

const fall = keyframes`
  0% {
    transform: scale(0);
    opacity: 1;
  }
  38% {
    transform: scale(1);
    animation-timing-function: cubic-bezier(.5, 0, .9, .6);
  }
  47% {
    transform: translateY(var(--fall));
    opacity: 1;
  }
  47.01%, 100% {
    transform: translateY(var(--fall));
    opacity: 0;
  }
`;

const puddle = keyframes`
  0%, 47% {
    opacity: 0;
  }
  47.01%, 62% {
    opacity: 1;
  }
  75%, 100% {
    opacity: 0;
  }
`;

const splash = keyframes`
  0%, 47% {
    transform: none;
    opacity: 0;
  }
  47.01% {
    opacity: 1;
    animation-timing-function: ease-out;
  }
  50% {
    transform: translate(calc(var(--spread) * .6), -16px);
    opacity: 1;
    animation-timing-function: ease-in;
  }
  54%, 100% {
    transform: translate(var(--spread), 0);
    opacity: 0;
  }
`;

const LavaDrip = ({x, from, to, delay}: Drip & {delay: number}) => {
  const timing = `${CYCLE}s linear -${delay}s infinite`;
  const texture: BoxProps = {
    position: 'absolute',
    left: `-${SIZE / 2}px`,
    boxSize: `${SIZE}px`,
    backgroundImage: 'url(/assets/textures/lava-drip.webp)',
    backgroundSize: '200% 100%',
    opacity: 0,
    sx: {imageRendering: 'pixelated'},
  };

  return (
    <Box
      position={'absolute'}
      left={`calc(50% + ${x} * var(--unit))`}
      top={`calc(${from} * var(--unit))`}
      height={`calc(${to - from} * var(--unit))`}
      sx={{'--fall': `calc(${to - from} * var(--unit) - ${SIZE * DROP_BOTTOM}px)`}}
    >
      <Box {...texture} top={0} transformOrigin={'50% 0'} animation={`${fall} ${timing}`} />
      <Box {...texture} bottom={`-${SIZE / 2}px`} backgroundPosition={'100% 0'} animation={`${puddle} ${timing}`} />
      {SPARKS.map((spread, index) => (
        <Box
          key={spread}
          position={'absolute'}
          bottom={0}
          boxSize={'3px'}
          background={EMBER_COLORS[index % EMBER_COLORS.length]}
          opacity={0}
          animation={`${splash} ${timing}`}
          sx={{'--spread': `${spread}px`}}
        />
      ))}
    </Box>
  );
};

interface LavaDripsProps extends BoxProps {
  scene: DripScene;
}

export const LavaDrips = ({scene, ...props}: LavaDripsProps) => (
  <Box position={'absolute'} inset={0} pointerEvents={'none'} aria-hidden {...props}>
    {drips[scene].map((drip, index) => <LavaDrip key={drip.x} delay={(index * 2.7) % CYCLE} {...drip} />)}
  </Box>
);
