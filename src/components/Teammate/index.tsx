import {Box, keyframes, Link, ListItem} from '@chakra-ui/react';
import React from 'react';
import {PUPPET_GROUND, puppets} from '../../data/puppets';
import {TeamMember} from '../../data/team';
import {getWaveSource, useWave} from '../../hooks/useWave';
import {Dog} from '../Dog';
import {NameTag} from '../NameTag';
import {Puppet} from '../Puppet';

export const TEAMMATE_WIDTH = 136;

const IDLE_ENERGY = 0.5;
const RIG_WIDTH = 208;
const RIG_HEIGHT = 216;
const FRAME_WIDTH = 190;
const FRAME_HEIGHT = 186;
const FRAME_LEFT = 1 - RIG_WIDTH / 2;
const FRAMES_PER_ROW = 30;
const FRAME_COUNT = 120;
const ROW_COUNT = FRAME_COUNT / FRAMES_PER_ROW;
const ROW_WIDTH = FRAME_WIDTH * FRAMES_PER_ROW;

const getFramePosition = (frame: number) =>
  `${-(frame % FRAMES_PER_ROW) * FRAME_WIDTH}px ${-Math.floor(frame / FRAMES_PER_ROW) * FRAME_HEIGHT}px`;

const wave = keyframes`
  ${Array.from({length: FRAME_COUNT}, (_, frame) => `
    ${frame / FRAME_COUNT * 100}% {
      background-position: ${getFramePosition(frame)};
    }
  `).join('')}
  100% {
    background-position: ${getFramePosition(FRAME_COUNT - 1)};
  }
`;

interface TeammateProps {
  member: TeamMember;
  index: number;
  offset: number;
}

export const Teammate = ({member, index, offset}: TeammateProps) => {
  const {key, name, rank, link, hasDog} = member;
  const assets = `/assets/team/${key}`;
  const waveSource = getWaveSource(key);
  const {isWaving, start, stop, finishLoop} = useWave(waveSource);

  const content = (
    <>
      <NameTag name={name} rank={rank} position={'relative'} zIndex={1} />
      <Box
        position={'relative'}
        height={{base: '164px', xl: '188px'}}
        filter={{base: 'brightness(1.3)', xl: 'none'}}
        background={{base: 'radial-gradient(50% 50%, rgba(0, 0, 0, .65), transparent) 50% 100% / 110px 16px no-repeat', xl: 'none'}}
      >
        <Puppet
          src={`${assets}/idle.webp`}
          rig={puppets[key]}
          energy={IDLE_ENERGY}
          offset={index}
          position={'absolute'}
          bottom={`-${PUPPET_GROUND}px`}
          left={'50%'}
          width={`${RIG_WIDTH}px`}
          height={`${RIG_HEIGHT}px`}
          marginLeft={`-${RIG_WIDTH / 2}px`}
          transform={{base: 'scale(.9)', xl: 'none'}}
          transformOrigin={'50% 100%'}
          pointerEvents={'none'}
          visibility={isWaving ? 'hidden' : undefined}
        />
        {isWaving && (
          <Box
            position={'absolute'}
            bottom={'-6px'}
            left={'50%'}
            width={`${FRAME_WIDTH}px`}
            height={`${FRAME_HEIGHT}px`}
            marginLeft={`${FRAME_LEFT}px`}
            pointerEvents={'none'}
            backgroundImage={`url(${waveSource})`}
            backgroundSize={`${ROW_WIDTH}px ${FRAME_HEIGHT * ROW_COUNT}px`}
            animation={`${wave} 2s step-end infinite`}
            onAnimationIteration={finishLoop}
          />
        )}
      </Box>
    </>
  );

  return (
    <ListItem
      position={{base: 'relative', xl: 'absolute'}}
      zIndex={isWaving ? 1 : undefined}
      bottom={{xl: '17px'}}
      left={{xl: `calc(50% + ${offset}px)`}}
      width={{xl: `${TEAMMATE_WIDTH}px`}}
      marginLeft={{xl: `-${TEAMMATE_WIDTH / 2}px`}}
      onMouseEnter={start}
      onMouseLeave={stop}
      onFocus={start}
      onBlur={stop}
    >
      {link ? (
        <Link href={link} isExternal role={'group'} display={'block'} _hover={{textDecoration: 'none'}}>{content}</Link>
      ) : content}
      {hasDog && (
        <Dog
          zIndex={1}
          bottom={'-15px'}
          left={'calc(50% + 12px)'}
          transform={{base: 'scale(.9)', xl: 'none'}}
          filter={{base: 'brightness(1.3)', xl: 'none'}}
        />
      )}
    </ListItem>
  );
};
