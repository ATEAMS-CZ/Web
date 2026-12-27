import {Box, chakra, Link} from '@chakra-ui/react';
import React, {useRef, useState} from 'react';
import {ADD_SERVER_URL} from '../../constants/links';
import {useStriderScene} from '../../hooks/useStriderScene';
import {SCENE_HEIGHT, SCENE_PADDING} from '../../scenes/striderScene';
import {PIXEL_SIZE} from '../../utils/pixelCanvas';

const OVERFLOW = SCENE_PADDING * PIXEL_SIZE;

export const AddServerButton = () => {
  const ref = useRef<HTMLCanvasElement>(null);
  const [isActive, setIsActive] = useState(false);
  useStriderScene(ref, isActive);

  return (
    <Link
      href={ADD_SERVER_URL}
      isExternal
      position={'relative'}
      display={'inline-flex'}
      alignItems={'center'}
      justifyContent={'center'}
      width={{base: '128px', md: '160px'}}
      height={`${SCENE_HEIGHT * PIXEL_SIZE}px`}
      fontWeight={600}
      textShadow={'0 2px 0 #000, 1px 0 0 #000a, -1px 0 0 #000a, 0 -1px 0 #000a, 0 0 7px #000c'}
      _hover={{textDecoration: 'none'}}
      onMouseEnter={() => setIsActive(true)}
      onMouseLeave={() => setIsActive(false)}
      onFocus={() => setIsActive(true)}
      onBlur={() => setIsActive(false)}
    >
      <chakra.canvas
        ref={ref}
        position={'absolute'}
        top={`-${OVERFLOW}px`}
        left={`-${OVERFLOW}px`}
        width={`calc(100% + ${2 * OVERFLOW}px)`}
        maxWidth={'none'}
        height={`calc(100% + ${2 * OVERFLOW}px)`}
        pointerEvents={'none'}
        aria-hidden
        sx={{imageRendering: 'pixelated'}}
      />
      <Box as={'span'} position={'relative'}>Přidat server</Box>
    </Link>
  );
};
