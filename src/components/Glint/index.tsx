import {chakra, HTMLChakraProps} from '@chakra-ui/react';
import React, {useRef} from 'react';
import {useGlint} from '../../hooks/useGlint';

interface GlintProps extends HTMLChakraProps<'canvas'> {
  src: string;
  isActive: boolean;
}

export const Glint = ({src, isActive, ...props}: GlintProps) => {
  const ref = useRef<HTMLCanvasElement>(null);
  useGlint(ref, src, isActive);

  return (
    <chakra.canvas
      ref={ref}
      position={'absolute'}
      top={'50%'}
      left={'50%'}
      boxSize={'100%'}
      transform={'translate(-50%, -50%)'}
      opacity={isActive ? 1 : 0}
      transition={'opacity .15s'}
      pointerEvents={'none'}
      aria-hidden
      {...props}
    />
  );
};
