import {Box, keyframes} from '@chakra-ui/react';
import React from 'react';
import {puppets} from '../../data/puppets';

const PIXEL = 3.97;
const RODS_PER_RING = 4;
const TURN_DURATION = 4.8;
const BOB_DURATION = 1.2;
const BOB_PHASE = 4;
const BOB_HEIGHT = 0.9;
const SINE = 'cubic-bezier(.37, 0, .63, 1)';
const FULL_TURN = 2 * Math.PI;

const RINGS = [
  {radius: 9, height: 14, angle: 0.4, isReversed: false},
  {radius: 7, height: 7, angle: 1.1, isReversed: true},
  {radius: 5, height: 0, angle: 0.2, isReversed: false},
];

const orbit = keyframes`
  from {
    transform: translateX(var(--radius));
  }
  to {
    transform: translateX(calc(var(--radius) * -1));
  }
`;

const depth = keyframes`
  0%, 49.99% {
    z-index: 1;
  }
  50%, 100% {
    z-index: -1;
  }
`;

const bob = keyframes`
  from {
    transform: translateY(var(--low));
  }
  to {
    transform: translateY(var(--high));
  }
`;

const {width, height} = puppets.blaze;

const toWidth = (value: number) => `${value * PIXEL / width * 100}%`;
const toHeight = (value: number) => `${-value * PIXEL / height * 100}%`;

const rods = RINGS.flatMap((ring) => Array.from({length: RODS_PER_RING}, (_, index) => {
  const angle = ring.angle + index * FULL_TURN / RODS_PER_RING;
  const progress = (ring.isReversed ? FULL_TURN - angle : angle) / FULL_TURN;

  return {
    ...ring,
    turnDelay: -(progress + 1) * TURN_DURATION,
    bobDelay: -((index % 2) * BOB_PHASE / FULL_TURN + 1.25) * BOB_DURATION,
  };
}));

const layer = {
  position: 'absolute',
  inset: 0,
  backgroundImage: 'url(/assets/mobs/blaze-parts.webp)',
  backgroundSize: '200% 100%',
} as const;

export const Blaze = () => (
  <Box position={'relative'} height={'100%'} sx={{isolation: 'isolate'}}>
    <Box {...layer} />
    {rods.map(({radius, height: ringHeight, isReversed, turnDelay, bobDelay}, index) => (
      <Box
        key={index}
        position={'absolute'}
        inset={0}
        animation={`${orbit} ${TURN_DURATION / 2}s ${SINE} ${turnDelay}s infinite alternate, ${depth} ${TURN_DURATION}s linear ${turnDelay}s infinite ${isReversed ? 'reverse' : 'normal'}`}
        sx={{'--radius': toWidth(radius)}}
      >
        <Box
          {...layer}
          backgroundPosition={'100% 0'}
          animation={`${bob} ${BOB_DURATION / 2}s ${SINE} ${bobDelay}s infinite alternate`}
          sx={{'--low': toHeight(ringHeight - BOB_HEIGHT), '--high': toHeight(ringHeight + BOB_HEIGHT)}}
        />
      </Box>
    ))}
  </Box>
);
