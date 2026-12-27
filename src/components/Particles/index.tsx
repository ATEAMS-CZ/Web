import {Box, BoxProps, keyframes} from '@chakra-ui/react';
import React from 'react';

const rise = keyframes`
  0% {
    transform: translate(0, 0);
    opacity: 0;
  }
  15%, 60% {
    opacity: 1;
  }
  100% {
    transform: translate(var(--drift), var(--rise));
    opacity: 0;
  }
`;

const spread = (index: number, step: number) => (index * step) % 1;

interface ParticlesProps extends BoxProps {
  colors: string[];
  count: number;
  distance: number;
  drift: number;
}

export const Particles = ({colors, count, distance, drift, ...props}: ParticlesProps) => (
  <Box position={'absolute'} pointerEvents={'none'} aria-hidden {...props}>
    {Array.from({length: count}, (_, index) => {
      const size = 3 + (index % 3);
      const duration = 4 + spread(index, 0.37) * 4;

      return (
        <Box
          key={index}
          position={'absolute'}
          left={`${spread(index, 0.618) * 100}%`}
          top={`${spread(index, 0.414) * 100}%`}
          width={`${size}px`}
          height={`${size}px`}
          background={colors[index % colors.length]}
          opacity={0}
          animation={`${rise} ${duration}s linear infinite`}
          style={{
            'animationDelay': `-${spread(index, 0.73) * duration}s`,
            '--drift': `${(spread(index, 0.29) - 0.5) * 2 * drift}px`,
            '--rise': `-${distance * (0.6 + spread(index, 0.53) * 0.4)}px`,
          } as React.CSSProperties}
        />
      );
    })}
  </Box>
);
