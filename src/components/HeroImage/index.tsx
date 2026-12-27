import {chakra} from '@chakra-ui/react';
import React from 'react';

const SCENE = '/assets/scenes/hero';
const MOBILE = '(max-width: 47.99em)';
const SIZES = 'max(100vw, 169.23vh)';
const WIDTHS = [1600, 2200, 3300, 4400];

export const HeroImage = () => (
  <picture>
    <source media={MOBILE} type={'image/avif'} srcSet={`${SCENE}-mobile.avif`} />
    <source media={MOBILE} srcSet={`${SCENE}-mobile.webp`} />
    <source type={'image/avif'} srcSet={WIDTHS.map((width) => `${SCENE}-${width}.avif ${width}w`).join(', ')} sizes={SIZES} />
    <source srcSet={`${SCENE}.webp 2200w, ${SCENE}@2x.webp 4400w`} sizes={SIZES} />
    <chakra.img
      alt={''}
      decoding={'sync'}
      width={'100%'}
      height={'100%'}
      background={'var(--hero-preview) 0 0 / 100% 100%'}
    />
  </picture>
);
