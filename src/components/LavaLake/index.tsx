import {Box} from '@chakra-ui/react';
import React from 'react';

const TILE = 64;
const SURFACE = 272;
const DEPTH = 11 * TILE;
const OVERHANG = 9 * TILE;
const CAMERA_DISTANCE = 26 * TILE;
const HORIZON = 150.4;

const texture = {
  position: 'absolute',
  backgroundImage: 'url(/assets/textures/lava-still.webp)',
  backgroundSize: `${TILE}px ${TILE}px`,
} as const;

export const LavaLake = () => (
  <Box
    layerStyle={'animatedLava'}
    position={'absolute'}
    inset={0}
    overflow={'hidden'}
    pointerEvents={'none'}
    aria-hidden
    sx={{perspective: `${CAMERA_DISTANCE}px`, perspectiveOrigin: `50% ${HORIZON}px`}}
  >
    <Box
      {...texture}
      top={`${SURFACE - DEPTH}px`}
      insetX={`-${OVERHANG}px`}
      height={`${DEPTH}px`}
      transform={'rotateX(90deg)'}
      transformOrigin={'50% 100%'}
    />
    <Box {...texture} top={`${SURFACE}px`} insetX={0} bottom={0} />
  </Box>
);
