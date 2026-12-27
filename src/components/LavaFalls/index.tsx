import {Box} from '@chakra-ui/react';
import React from 'react';
import {lavaFalls, LavaScene} from '../../data/lava';

const MASKS: Record<LavaScene, string> = {
  hero: 'scenes/hero',
  cave: 'scenes/cave',
  footer: 'footer/scene',
};

interface LavaFallsProps {
  scene: LavaScene;
}

export const LavaFalls = ({scene}: LavaFallsProps) => (
  <>
    {lavaFalls[scene].map(({left, top, width, height, tileWidth, tileHeight, offset}, index) => (
      <Box
        key={left}
        layerStyle={'animatedLava'}
        position={'absolute'}
        left={`${left}%`}
        top={`${top}%`}
        width={`${width}%`}
        height={`${height}%`}
        backgroundImage={'url(/assets/textures/lava-flow.webp)'}
        backgroundSize={`${tileWidth}% ${tileHeight}%`}
        backgroundPosition={`${offset}% 100%`}
        pointerEvents={'none'}
        aria-hidden
        sx={{
          maskImage: `url(/assets/${MASKS[scene]}-lava-${index}.webp)`,
          maskSize: '100% 100%',
        }}
      />
    ))}
  </>
);
