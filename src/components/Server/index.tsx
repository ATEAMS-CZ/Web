import {Flex, Image, Link, ListItem, Text} from '@chakra-ui/react';
import React, {useState} from 'react';
import {ServerItem} from '../../data/servers';
import {Glint} from '../Glint';

const LOGO_SIZE = 'var(--logo-size)';

interface ServerProps extends ServerItem {
  index: number;
}

export const Server = ({index, name, url, logo}: ServerProps) => {
  const [isActive, setIsActive] = useState(false);
  const image = `/assets/servers/${logo}/logo.webp`;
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
          <Image
            src={image}
            alt={''}
            loading={'lazy'}
            boxSize={'100%'}
            objectFit={'contain'}
            filter={'drop-shadow(0 4px 0 rgba(0, 0, 0, .35))'}
          />
          <Glint src={image} isActive={isActive} />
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
