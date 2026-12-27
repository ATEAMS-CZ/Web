import {Box, BoxProps, keyframes} from '@chakra-ui/react';
import React from 'react';
import {PuppetRig, PuppetRole} from '../../data/puppets';

const sway = keyframes`
  from {
    transform: rotate(var(--from)) translate(var(--from-x), 0);
  }
  to {
    transform: rotate(var(--to)) translate(var(--to-x), var(--drop));
  }
`;

const look = keyframes`
  0%, 30%, 100% {
    transform: rotate(var(--from)) translate(var(--from-x), 0);
  }
  42%, 58% {
    transform: rotate(0) translate(0, var(--drop));
  }
  70%, 88% {
    transform: rotate(var(--to)) translate(var(--to-x), 0);
  }
`;

const blink = keyframes`
  0%, 96.9% {
    opacity: 0;
  }
  97%, 100% {
    opacity: 1;
  }
`;

const glitch = keyframes`
  0%, 79.9% {
    opacity: 0;
  }
  80%, 100% {
    opacity: 1;
  }
`;

const scramble = keyframes`
  from {
    background-position-x: var(--first);
  }
  to {
    background-position-x: var(--last);
  }
`;

interface Motion {
  keyframes: string;
  duration: number;
  alternate: boolean;
  angles: [number, number];
  shift: number;
  drop: number;
}

const motions: Record<PuppetRole, Motion | undefined> = {
  base: undefined,
  body: {keyframes: sway, duration: 1.5, alternate: true, angles: [-4, 4], shift: 1, drop: 3},
  cape: {keyframes: sway, duration: 2.3, alternate: true, angles: [-4, 4], shift: 0, drop: 0},
  head: {keyframes: look, duration: 5.2, alternate: false, angles: [-6, 6], shift: 2, drop: 1.5},
  tail: {keyframes: sway, duration: 1.9, alternate: true, angles: [-6, 6], shift: 0, drop: 0},
  wag: {keyframes: sway, duration: 0.32, alternate: true, angles: [-14, 14], shift: 0, drop: 0},
  legL: {keyframes: sway, duration: 1.3, alternate: true, angles: [5, -7], shift: 0, drop: 0},
  legR: {keyframes: sway, duration: 1.1, alternate: true, angles: [-6, 6], shift: 0, drop: 0},
  armL: {keyframes: sway, duration: 1.7, alternate: true, angles: [2, -12], shift: 0, drop: 0},
  armR: {keyframes: sway, duration: 1.7, alternate: true, angles: [-2, 12], shift: 0, drop: 0},
};

interface PuppetProps extends BoxProps {
  src: string;
  rig: PuppetRig;
  energy?: number;
  tempo?: number;
  tilt?: number;
  offset?: number;
}

export const Puppet = ({src, rig, energy = 1, tempo = 1, tilt = 0, offset = 0, ...props}: PuppetProps) => {
  const frameCount = rig.layers.length + rig.lids;
  const position = (index: number) => `${index * 100 / (frameCount - 1)}%`;
  const eyelids = rig.lids > 1 ?
    `${glitch} 7s linear -${offset * 1.3}s infinite, ${scramble} .7s steps(${rig.lids}) infinite` :
    `${blink} ${3.8 + offset * 0.37}s linear -${offset * 1.3}s infinite`;
  const frame = (index: number): BoxProps => ({
    position: 'absolute',
    inset: 0,
    backgroundImage: `url(${src})`,
    backgroundSize: `${frameCount * 100}% 100%`,
    backgroundPosition: `${position(index)} 0`,
  });

  return (
    <Box position={'relative'} aria-hidden {...props}>
      {rig.layers.map(({role, x, y}, index) => {
        const motion = motions[role];

        return (
          <Box
            key={role}
            {...frame(index)}
            transformOrigin={`${x}% ${y}%`}
            animation={motion && `${motion.keyframes} ${motion.duration / tempo}s ease-in-out infinite ${motion.alternate ? 'alternate' : 'normal'}`}
            transition={'rotate .25s ease-out'}
            style={motion && {
              'rotate': role === 'head' ? `${tilt}deg` : undefined,
              'animationDelay': `-${offset * 1.1}s`,
              '--from': `${motion.angles[0] * energy}deg`,
              '--to': `${motion.angles[1] * energy}deg`,
              '--from-x': `${-motion.shift * energy}%`,
              '--to-x': `${motion.shift * energy}%`,
              '--drop': `${motion.drop * energy}%`,
            } as React.CSSProperties}
          >
            {role === 'head' && rig.lids > 0 && (
              <Box
                {...frame(rig.layers.length)}
                opacity={0}
                animation={eyelids}
                sx={{'--first': position(rig.layers.length), '--last': position(frameCount)}}
              />
            )}
          </Box>
        );
      })}
    </Box>
  );
};
