import {Box, keyframes} from '@chakra-ui/react';
import React from 'react';
import {PuppetRole, puppets} from '../../data/puppets';
import {FigureTag} from '../FigureTag';

const WIDTH = 176;
const HEIGHT = 212;
const STEP_DURATION = 0.8;
const SINE = 'cubic-bezier(.37, 0, .63, 1)';
const TIMING = '44s linear -14s infinite';

const SWINGS: Partial<Record<PuppetRole, number>> = {
  legL: 26,
  legR: -26,
  body: 1.8,
};

const swing = keyframes`
  from {
    transform: rotate(var(--swing));
  }
  to {
    transform: rotate(calc(var(--swing) * -1));
  }
`;

const bounce = keyframes`
  0%, 100% {
    transform: none;
    animation-timing-function: cubic-bezier(.33, .6, .67, 1);
  }
  50% {
    transform: translateY(-3.2px);
    animation-timing-function: cubic-bezier(.33, 0, .67, .4);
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
    top={'49px'}
    left={`calc(50% - ${WIDTH / 2}px)`}
    width={`${WIDTH}px`}
    height={`${HEIGHT}px`}
    transform={'translateX(500px)'}
    animation={`${ride} ${TIMING}`}
    aria-hidden
    sx={{'--edge': {base: 'calc(50vw / .58 + 100px)', md: 'calc(50vw + 100px)'}}}
  >
    <Box height={'100%'} animation={`${turn} ${TIMING}`}>
      <Box position={'relative'} height={'100%'} animation={`${bounce} ${STEP_DURATION}s infinite`}>
        {puppets.taxi.layers.map(({role, x, y}, index, {length}) => (
          <Box
            key={role}
            position={'absolute'}
            inset={0}
            backgroundImage={'url(/assets/mobs/taxi.webp)'}
            backgroundSize={`${WIDTH * length}px ${HEIGHT}px`}
            backgroundPosition={`${-WIDTH * index}px 0`}
            transformOrigin={`${x}% ${y}%`}
            animation={`${swing} ${STEP_DURATION}s ${SINE} infinite alternate`}
            sx={{'--swing': `${SWINGS[role]}deg`}}
          />
        ))}
      </Box>
    </Box>
    <FigureTag
      memberKey={'gggedr'}
      top={'14px'}
      fontSize={{base: '19px', md: '15px'}}
      lineHeight={{base: '25px', md: '20px'}}
    />
  </Box>
);
