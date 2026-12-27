import {Box, BoxProps, keyframes} from '@chakra-ui/react';
import React from 'react';

const SIZE = 30;
const CYCLE = 7.2;
const CHIN = 57;

const eyes = [
  {x: 31, y: 26, phase: 0},
  {x: 57, y: 26, phase: CYCLE / 2},
];

const cry = keyframes`
  0%, 50% {
    transform: scale(0);
    opacity: 1;
  }
  58% {
    transform: scale(1);
    animation-timing-function: ease-in;
  }
  78% {
    transform: translateY(var(--chin));
    animation-timing-function: cubic-bezier(.5, 0, .9, .7);
  }
  87.5% {
    transform: translateY(var(--floor));
    opacity: 1;
  }
  87.51%, 100% {
    transform: translateY(var(--floor));
    opacity: 0;
  }
`;

const splash = keyframes`
  0%, 87.5% {
    opacity: 0;
  }
  87.51%, 92% {
    opacity: 1;
  }
  97%, 100% {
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
};

interface GhastTearsProps {
  height: number;
  fall: number;
  offset: number;
}

export const GhastTears = ({height, fall, offset}: GhastTearsProps) => (
  <>
    {eyes.map(({x, y, phase}) => {
      const timing = `${CYCLE}s linear -${offset + phase}s infinite`;
      const floor = height * (1 - y / 100) + fall;

      return (
        <Box
          key={x}
          position={'absolute'}
          left={`${x}%`}
          top={`${y}%`}
          height={`calc(${floor} * var(--unit))`}
          sx={{
            'imageRendering': 'pixelated',
            '--chin': `calc(${height * (CHIN - y) / 100} * var(--unit))`,
            '--floor': `calc(${floor} * var(--unit) - ${SIZE * 0.44}px)`,
          }}
        >
          <Box {...texture} top={0} transformOrigin={'50% 0'} animation={`${cry} ${timing}`} />
          <Box {...texture} bottom={`-${SIZE / 2}px`} backgroundPosition={'100% 0'} animation={`${splash} ${timing}`} />
        </Box>
      );
    })}
  </>
);
