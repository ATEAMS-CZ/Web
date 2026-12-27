import {Box, BoxProps, chakra, keyframes} from '@chakra-ui/react';
import React, {useEffect, useRef, useState} from 'react';
import {puppets} from '../../data/puppets';
import {Puppet} from '../Puppet';

const HEART_COUNT = 7;
const HEART_LIFETIME = 800;
const JOY_DURATION = 2200;
const HEAD_TILT = 22;

const random = (from: number, to: number) => from + Math.random() * (to - from);

const createHeart = () => ({
  id: Math.random(),
  left: random(8, 76),
  top: random(-6, 44),
  drift: random(-10, 10),
  rise: random(-46, -30),
  delay: random(0, 180),
});

type Heart = ReturnType<typeof createHeart>;

const float = keyframes`
  0% {
    transform: scale(0);
  }
  6% {
    transform: scale(1);
  }
  100% {
    transform: translate(var(--drift), var(--rise));
  }
`;

const rig = puppets.wolf;

export const Dog = (props: BoxProps) => {
  const [hearts, setHearts] = useState<Heart[]>([]);
  const [isHappy, setIsHappy] = useState(false);
  const timer = useRef<number>();

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const pet = () => {
    window.clearTimeout(timer.current);
    setHearts((current) => [...current, ...Array.from({length: HEART_COUNT}, createHeart)]);
    setIsHappy(true);
    timer.current = window.setTimeout(() => setIsHappy(false), JOY_DURATION);
  };

  const removeHeart = (id: number) => setHearts((current) => current.filter((heart) => heart.id !== id));

  return (
    <Box position={'absolute'} width={`${rig.width}px`} height={`${rig.height}px`} pointerEvents={'none'} {...props}>
      <Puppet
        src={'/assets/mobs/wolf.webp'}
        rig={rig}
        height={'100%'}
        energy={isHappy ? 1.6 : 0.8}
        tempo={isHappy ? 1.8 : 1}
        tilt={isHappy ? HEAD_TILT : 0}
        offset={2}
      />
      <chakra.button
        type={'button'}
        aria-label={'Pohladit pejska'}
        position={'absolute'}
        inset={'2px 16px 8px 14px'}
        pointerEvents={'auto'}
        onClick={pet}
      />
      {hearts.map(({id, left, top, drift, rise, delay}) => (
        <Box
          key={id}
          position={'absolute'}
          left={`${left}px`}
          top={`${top}px`}
          boxSize={'18px'}
          backgroundImage={'url(/assets/textures/heart.webp)'}
          backgroundSize={'100% 100%'}
          animation={`${float} ${HEART_LIFETIME}ms cubic-bezier(.1, .7, .3, 1) ${delay}ms both`}
          onAnimationEnd={() => removeHeart(id)}
          aria-hidden
          sx={{'imageRendering': 'pixelated', '--drift': `${drift}px`, '--rise': `${rise}px`}}
        />
      ))}
    </Box>
  );
};
