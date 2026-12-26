import {Flex, FlexProps, Text} from '@chakra-ui/react';
import React from 'react';
import {Rank, rankColors} from '../../data/team';

export interface NameTagProps extends FlexProps {
  name: string;
  rank: Rank;
}

export const NameTag = ({name, rank, ...props}: NameTagProps) => (
  <Flex
    flexDirection={'column'}
    alignItems={'center'}
    rowGap={'2px'}
    fontFamily={'heading'}
    fontSize={'15px'}
    fontWeight={800}
    lineHeight={'20px'}
    letterSpacing={'-0.02em'}
    whiteSpace={'nowrap'}
    {...props}
  >
    <Text as={'span'} paddingX={'5px'} background={'blackAlpha.600'} color={rankColors[rank]}>{rank}</Text>
    <Text as={'span'} paddingX={'5px'} background={'blackAlpha.600'} _groupHover={{textDecoration: 'underline'}}>{name}</Text>
  </Flex>
);
