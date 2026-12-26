import {Box, BoxProps, keyframes} from '@chakra-ui/react';
import React from 'react';

const flicker = keyframes`
  0%, 100% {
    opacity: .15;
  }
  18% {
    opacity: .6;
  }
  30% {
    opacity: .35;
  }
  52% {
    opacity: .85;
  }
  61% {
    opacity: .5;
  }
  80% {
    opacity: .7;
  }
`;

const layers = [
  {name: 'a', duration: 4.6},
  {name: 'b', duration: 5.9},
];

interface SceneGlowProps extends BoxProps {
  scene: string;
}

export const SceneGlow = ({scene, ...props}: SceneGlowProps) => (
  <>
    {layers.map(({name, duration}) => (
      <Box
        key={name}
        position={'absolute'}
        inset={0}
        backgroundImage={`url(/assets/${scene}-glow-${name}.webp)`}
        opacity={0.4}
        animation={`${flicker} ${duration}s ease-in-out infinite`}
        pointerEvents={'none'}
        aria-hidden
        {...props}
      />
    ))}
  </>
);
