import {extendTheme} from '@chakra-ui/react';

const PIXEL_SHADOW = 'inset 4px 4px 0 #ff7f8c, inset -4px -4px 0 #7c1826, 0 0 0 4px #0a0d0e';

const texture = (name: string) => ({
  backgroundImage: `url(/assets/textures/${name}.webp)`,
  backgroundPosition: '50% 0',
  backgroundSize: {base: '1600px auto', md: '2560px auto'},
  imageRendering: 'pixelated',
});

export const theme = extendTheme({
  config: {
    initialColorMode: 'dark',
    useSystemColorMode: false,
  },
  breakpoints: {
    xl: '77.5em',
  },
  fonts: {
    body: `'Rubik', system-ui, sans-serif`,
    heading: `'Baloo 2', 'Rubik', sans-serif`,
  },
  colors: {
    nether: {
      200: '#cbbcbe',
      700: '#1a0709',
      800: '#100405',
    },
    brand: {
      100: '#ff7f8c',
      300: '#ff5a5a',
      500: '#c22d3d',
      600: '#a82434',
      700: '#7c1826',
    },
    rank: {
      manager: '#ff9aa0',
      webMaster: '#ff9fd2',
      developer: '#c9b8ff',
      helper: '#ffd257',
    },
  },
  shadows: {
    outline: '0 0 0 3px #ffd257',
  },
  space: {
    page: 'max(clamp(18px, 5vw, 72px), calc(50% - 576px))',
  },
  layerStyles: {
    netherrack: texture('netherrack'),
    bedrock: {
      ...texture('bedrock'),
      backgroundImage: 'linear-gradient(rgba(12, 6, 8, .66), rgba(12, 6, 8, .66)), url(/assets/textures/bedrock.webp)',
    },
    animatedLava: {
      'imageRendering': 'pixelated',
      '@media (prefers-reduced-motion: reduce)': {display: 'none'},
    },
  },
  styles: {
    global: {
      'body': {
        background: 'nether.700',
        color: 'white',
        lineHeight: 1.55,
      },
      'p': {
        textWrap: 'pretty',
      },
    },
  },
  components: {
    Heading: {
      baseStyle: {
        fontWeight: 800,
        letterSpacing: '-0.01em',
      },
    },
    Link: {
      baseStyle: {
        color: 'white',
      },
    },
    Button: {
      variants: {
        pixel: {
          height: '58px',
          paddingX: '26px',
          paddingTop: '4px',
          borderRadius: 0,
          fontFamily: 'heading',
          fontSize: '22px',
          fontWeight: 800,
          color: 'white',
          background: 'brand.500',
          boxShadow: PIXEL_SHADOW,
          _hover: {
            background: 'brand.600',
          },
          _active: {
            background: 'brand.700',
          },
          _focusVisible: {
            outline: '3px solid #ffd257',
            outlineOffset: '6px',
            boxShadow: PIXEL_SHADOW,
          },
        },
      },
    },
  },
});
