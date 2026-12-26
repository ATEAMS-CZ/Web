import {Box} from '@chakra-ui/react';
import React from 'react';
import {EMBER_COLORS, PORTAL_COLORS} from '../../constants/particles';
import {heroFigures} from '../../data/hero';
import {retina} from '../../utils/retina';
import {FigureTag} from '../FigureTag';
import {LavaFalls} from '../LavaFalls';
import {Particles} from '../Particles';
import {SceneGlow} from '../SceneGlow';
import {Stage} from '../Stage';

const MAX_TAG = {base: 12, md: 18};
const MIN_TAG = {base: 9, md: 11};
const MOBILE_HEADING_TOP = 60;

const portalArea = {
  left: '46.59%',
  top: '30.15%',
  width: '16.82%',
  height: '31.23%',
};

export const HeroScene = () => (
  <Stage position={'absolute'} inset={0} overflow={'hidden'} aria-hidden sx={{containerType: 'size'}}>
    <Box
      position={'absolute'}
      top={{base: 0, md: 'auto'}}
      bottom={{md: 0}}
      left={{base: '60%', md: '50%'}}
      width={{base: '846px', md: 'max(100cqw, 169.23cqh)'}}
      transform={{base: 'translateX(-60%)', md: 'translateX(-50%)'}}
      backgroundImage={{base: 'url(/assets/scenes/hero-mobile.webp)', md: retina('/assets/scenes/hero')}}
      backgroundSize={'100% 100%'}
      sx={{aspectRatio: '2200 / 1300'}}
    >
      <LavaFalls scene={'hero'} />
      <SceneGlow scene={'scenes/hero'} backgroundSize={'100% 100%'} />
      <Box
        position={'absolute'}
        {...portalArea}
        backgroundImage={'url(/assets/textures/portal.webp)'}
        backgroundSize={'calc(100% / 13) calc(100% / 14)'}
        mixBlendMode={'screen'}
        opacity={0.7}
        sx={{
          'imageRendering': 'pixelated',
          'maskImage': 'url(/assets/scenes/portal-mask.webp)',
          'maskSize': '100% 100%',
          '@media (prefers-reduced-motion: reduce)': {display: 'none'},
        }}
      />
      <Particles {...portalArea} colors={PORTAL_COLORS} count={26} distance={90} drift={120} />
      <Particles left={0} bottom={'4%'} width={'100%'} height={'46%'} colors={EMBER_COLORS} count={34} distance={260} drift={50} />
      {heroFigures.map(({key, x, y, scale}) => (
        <FigureTag
          key={key}
          memberKey={key}
          display={{base: y < MOBILE_HEADING_TOP ? 'flex' : 'none', md: 'flex'}}
          left={`${x}%`}
          top={`${y}%`}
          fontSize={{base: `${Math.max(MIN_TAG.base, MAX_TAG.base * scale)}px`, md: `${Math.max(MIN_TAG.md, MAX_TAG.md * scale)}px`}}
          lineHeight={1.3}
        />
      ))}
    </Box>
  </Stage>
);
