import {Flex, Image, Link, ListItem, Text} from '@chakra-ui/react';
import React, {useState} from 'react';
import {ServerItem} from '../../data/servers';
import {Glint} from '../Glint';

const LOGO_SIZE = 'var(--logo-size)';
const PLUS_SIZE = '33%';
const PLUS_URL = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256" viewBox="0 0 8 8" shape-rendering="crispEdges"><path fill="#fff" d="M3 0h2v3h3v2H5v3H3V5H0V3h3z"/></svg>')}`;

interface ServerProps extends ServerItem {
  index: number;
}

export const Server = ({index, name, url, logo}: ServerProps) => {
  const [isActive, setIsActive] = useState(false);
  const image = logo ? `/assets/servers/${logo}/logo.webp` : PLUS_URL;
  const desktop = {column: index % 4, row: Math.floor(index / 4)};
  const mobile = {column: index % 2, row: Math.floor(index / 2)};

  return (
    <ListItem
      position={'absolute'}
      left={{
        base: `${27.39 + mobile.column * 45.22}%`,
        md: `calc(50% + ${(desktop.column - 1.5) * 256.6} * var(--unit))`,
      }}
      top={{
        base: `${33.48 + mobile.row * 16.04}%`,
        md: `calc(${667 + desktop.row * 350} * var(--unit))`,
      }}
      width={LOGO_SIZE}
      marginLeft={`calc(${LOGO_SIZE} / -2)`}
      marginTop={`calc(${LOGO_SIZE} / -2)`}
    >
      <Link
        href={url}
        isExternal
        role={'group'}
        display={'block'}
        _hover={{textDecoration: 'none'}}
        onMouseEnter={() => setIsActive(true)}
        onMouseLeave={() => setIsActive(false)}
        onFocus={() => setIsActive(true)}
        onBlur={() => setIsActive(false)}
      >
        <Flex
          position={'relative'}
          height={LOGO_SIZE}
          alignItems={'center'}
          justifyContent={'center'}
        >
          {!logo && (
            <Flex
              position={'absolute'}
              boxSize={'78%'}
              border={'4px dashed'}
              borderColor={'whiteAlpha.600'}
              background={'blackAlpha.400'}
            />
          )}
          <Image
            src={image}
            alt={''}
            loading={'lazy'}
            position={'relative'}
            boxSize={logo ? '100%' : PLUS_SIZE}
            objectFit={'contain'}
            filter={logo && 'drop-shadow(0 4px 0 rgba(0, 0, 0, .35))'}
          />
          <Glint src={image} isActive={isActive} boxSize={logo ? '100%' : PLUS_SIZE} />
        </Flex>
        <Text
          position={'relative'}
          left={'50%'}
          width={'max-content'}
          marginTop={1}
          transform={'translateX(-50%)'}
          fontFamily={'heading'}
          fontWeight={800}
          fontSize={{base: '16px', xl: '21px'}}
          lineHeight={1.3}
          _groupHover={{textDecoration: 'underline'}}
        >
          {name}
        </Text>
      </Link>
    </ListItem>
  );
};
