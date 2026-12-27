import {Box, BoxProps} from '@chakra-ui/react';
import React, {useEffect, useRef, useState} from 'react';
import {useInView} from '../../hooks/useInView';

const LOAD_MARGIN = '800px 0px';
const PLAY_MARGIN = '100px 0px';

interface StageProps extends BoxProps {
  isLazy?: boolean;
}

export const Stage = ({isLazy = false, ...props}: StageProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const isNear = useInView(ref, LOAD_MARGIN);
  const isPlaying = useInView(ref, PLAY_MARGIN);
  const [isLoaded, setIsLoaded] = useState(!isLazy);

  useEffect(() => {
    if (isNear) setIsLoaded(true);
  }, [isNear]);

  return <Box ref={ref} data-pending={isLoaded ? undefined : ''} data-paused={isPlaying ? undefined : ''} {...props} />;
};
