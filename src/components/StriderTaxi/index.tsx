import {Box, keyframes} from '@chakra-ui/react';
import React from 'react';
import {FigureTag} from '../FigureTag';

const WIDTH = 176;
const HEIGHT = 212;
const FRAME_COUNT = 16;
const TIMING = '44s linear -14s infinite';

const walk = keyframes`
  to {
    background-position-x: -${WIDTH * FRAME_COUNT}px;
  }
`;

const ride = keyframes`
  0%, 100% {
    transform: translateX(calc(var(--edge) * -1));
  }
  50% {
    transform: translateX(var(--edge));
  }
`;

const turn = keyframes`
  0%, 49.99% {
    transform: none;
  }
  50%, 100% {
    transform: scaleX(-1);
  }
`;

export const StriderTaxi = () => (
  <Box
    position={'absolute'}
    top={'47px'}
    left={`calc(50% - ${WIDTH / 2}px)`}
    width={`${WIDTH}px`}
    height={`${HEIGHT}px`}
    transform={'translateX(500px)'}
    animation={`${ride} ${TIMING}`}
    aria-hidden
    sx={{'--edge': {base: 'calc(50vw / .58 + 100px)', md: 'calc(50vw + 100px)'}}}
  >
    <Box
      height={'100%'}
      backgroundImage={'url(/assets/mobs/strider-taxi.webp)'}
      backgroundSize={`${WIDTH * FRAME_COUNT}px ${HEIGHT}px`}
      animation={`${walk} 1.6s steps(${FRAME_COUNT}) infinite, ${turn} ${TIMING}`}
    />
    <FigureTag
      memberKey={'gggedr'}
      top={'14px'}
      fontSize={{base: '19px', md: '15px'}}
      lineHeight={{base: '25px', md: '20px'}}
    />
  </Box>
);
