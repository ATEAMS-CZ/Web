import {Flex, keyframes, Link} from '@chakra-ui/react';
import {IconDefinition} from '@fortawesome/fontawesome-svg-core';
import {FontAwesomeIcon} from '@fortawesome/react-fontawesome';
import React from 'react';

const SCENE_HEIGHT = 336;
const CARRIER_WIDTH = 208;
const GROUND = 256;
const SIGN_WIDTH = 172;
const SIGN_HEIGHT = 76;

const hover = keyframes`
  from {
    translate: 0 -4px;
  }
  to {
    translate: 0 4px;
  }
`;

const wobble = keyframes`
  from {
    rotate: -.8deg;
  }
  to {
    rotate: .8deg;
  }
`;

export interface FooterSignProps {
  label: string;
  href: string;
  icon: IconDefinition;
  carrier: string;
  left: number;
  top: number;
  tilt: number;
}

export const FooterSign = ({label, href, icon, carrier, left, top, tilt}: FooterSignProps) => (
  <Link
    href={href}
    isExternal={href.startsWith('https')}
    position={'absolute'}
    top={`${top - SIGN_HEIGHT / 2}px`}
    left={`calc(50% + ${left - SIGN_WIDTH / 2}px)`}
    display={'flex'}
    alignItems={'center'}
    justifyContent={'center'}
    width={`${SIGN_WIDTH}px`}
    height={`${SIGN_HEIGHT}px`}
    transformOrigin={`50% ${GROUND - top + SIGN_HEIGHT / 2}px`}
    transition={'transform .18s ease-out'}
    animation={carrier === 'ghast' ? `${hover} 2.6s ease-in-out infinite alternate` : `${wobble} 1.9s ease-in-out infinite alternate`}
    _hover={{transform: 'translateY(-10px)'}}
    _before={{
      content: '""',
      position: 'absolute',
      top: `${SIGN_HEIGHT / 2 - top}px`,
      left: `${(SIGN_WIDTH - CARRIER_WIDTH) / 2}px`,
      width: `${CARRIER_WIDTH}px`,
      height: `${SCENE_HEIGHT}px`,
      background: `url(/assets/footer/${carrier}.webp) 0 0 / 100% 100% no-repeat`,
      pointerEvents: 'none',
    }}
  >
    <Flex
      position={'relative'}
      alignItems={'center'}
      gap={2}
      transform={`rotate(${tilt}deg)`}
      fontFamily={'heading'}
      fontSize={'26px'}
      fontWeight={800}
      lineHeight={1}
      whiteSpace={'nowrap'}
      textShadow={'0 3px 0 rgba(0, 0, 0, .55)'}
    >
      <FontAwesomeIcon icon={icon} />
      {label}
    </Flex>
  </Link>
);
