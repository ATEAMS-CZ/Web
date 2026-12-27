import {Box, BoxProps, keyframes} from '@chakra-ui/react';
import React from 'react';
import {floors, MobPlacement, mobs, MobScene} from '../../data/mobs';
import {PUPPET_GROUND, puppets} from '../../data/puppets';
import {FigureTag} from '../FigureTag';
import {FallingTears, SlidingTears} from '../GhastTears';
import {Puppet} from '../Puppet';
import {Stage} from '../Stage';

const BLAZE_FRAMES = 24;
const FLOAT_OFFSET = 0.7;
const FAN_PREFIX = 'fan-';
const FLYING_MOBS = ['ghast', 'blaze'];

const float = keyframes`
  from {
    transform: translateY(-6%);
  }
  to {
    transform: translateY(6%);
  }
`;

const breathe = keyframes`
  to {
    transform: scaleY(1.03);
  }
`;

const spin = keyframes`
  to {
    background-position-x: ${BLAZE_FRAMES / (BLAZE_FRAMES - 1) * 100}%;
  }
`;

interface MobProps extends MobPlacement {
  scene: MobScene;
  offset: number;
}

const Mob = ({name, x, y, scale, flip, scene, offset}: MobProps) => {
  const rig = puppets[name];
  const src = `/assets/mobs/${name}.webp`;
  const height = rig.height * scale;
  const floatDelay = offset * FLOAT_OFFSET;
  const floor = (floors[scene].find((level) => level >= y) ?? y) - y + height - PUPPET_GROUND * scale;

  return (
    <Stage
      isLazy
      position={'absolute'}
      left={`calc(50% + ${x - rig.width * scale / 2} * var(--unit))`}
      top={`calc(${y - (rig.height - PUPPET_GROUND) * scale} * var(--unit))`}
      width={`calc(${rig.width * scale} * var(--unit))`}
      height={`calc(${height} * var(--unit))`}
      transform={flip ? 'scaleX(-1)' : undefined}
    >
      <Box
        height={'100%'}
        transformOrigin={'50% 100%'}
        animation={`${FLYING_MOBS.includes(name) ? float : breathe} 1.8s ease-in-out -${floatDelay}s infinite alternate`}
      >
        {name === 'blaze' ? (
          <Box
            height={'100%'}
            backgroundImage={`url(${src})`}
            backgroundSize={`${BLAZE_FRAMES * 100}% 100%`}
            animation={`${spin} 1.2s steps(${BLAZE_FRAMES}) infinite`}
          />
        ) : (
          <Puppet src={src} rig={rig} height={'100%'} offset={offset} />
        )}
        {name === 'ghast' && <SlidingTears height={height} index={offset} floatDelay={floatDelay} />}
      </Box>
      {name === 'ghast' && <FallingTears height={height} floor={floor} index={offset} floatDelay={floatDelay} />}
      {name.startsWith(FAN_PREFIX) && (
        <FigureTag
          memberKey={name.slice(FAN_PREFIX.length)}
          top={'calc(4 * var(--unit))'}
          fontSize={{base: '12px', xl: '15px'}}
          lineHeight={{base: '16px', xl: '20px'}}
        />
      )}
    </Stage>
  );
};

interface MobsProps extends BoxProps {
  scene: MobScene;
}

export const Mobs = ({scene, ...props}: MobsProps) => (
  <Box position={'absolute'} inset={0} pointerEvents={'none'} aria-hidden {...props}>
    {mobs[scene].map((mob, index) => <Mob key={`${mob.name}-${mob.x}`} scene={scene} offset={index} {...mob} />)}
  </Box>
);
