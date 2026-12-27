import {Box, chakra, Link} from '@chakra-ui/react';
import React, {useRef, useState} from 'react';
import {useHoverScene} from '../../hooks/useHoverScene';
import {HOVER_MARGIN, HoverSceneLoader} from '../../scenes/hoverScene';
import {PIXEL_SIZE} from '../../utils/pixelCanvas';

interface NavLinkProps {
  label: string;
  href: string;
  loadScene: HoverSceneLoader;
}

export const NavLink = ({label, href, loadScene}: NavLinkProps) => {
  const ref = useRef<HTMLCanvasElement>(null);
  const [isActive, setIsActive] = useState(false);
  useHoverScene(ref, loadScene, isActive);

  return (
    <Link
      href={href}
      position={'relative'}
      display={'inline-flex'}
      alignItems={'center'}
      height={'44px'}
      fontWeight={600}
      _hover={{textDecoration: 'none'}}
      onMouseEnter={() => setIsActive(true)}
      onMouseLeave={() => setIsActive(false)}
      onFocus={() => setIsActive(true)}
      onBlur={() => setIsActive(false)}
    >
      <chakra.canvas
        ref={ref}
        position={'absolute'}
        top={`-${HOVER_MARGIN.top * PIXEL_SIZE}px`}
        left={`-${HOVER_MARGIN.x * PIXEL_SIZE}px`}
        display={{base: 'none', lg: 'block'}}
        width={`calc(100% + ${2 * HOVER_MARGIN.x * PIXEL_SIZE}px)`}
        maxWidth={'none'}
        height={`calc(100% + ${(HOVER_MARGIN.top + HOVER_MARGIN.bottom) * PIXEL_SIZE}px)`}
        pointerEvents={'none'}
        aria-hidden
        sx={{imageRendering: 'pixelated'}}
      />
      <Box as={'span'} position={'relative'} textShadow={'0 2px 0 rgba(0, 0, 0, .6)'}>{label}</Box>
    </Link>
  );
};
