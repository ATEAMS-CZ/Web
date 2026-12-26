import {Avatar, Box, Link, Text} from '@chakra-ui/react';
import useSWR from 'swr';
import {getData} from '../../services';
import {DiscordUser} from '../../interfaces/DiscordUser';
import {Rank} from '../../enums/Rank';
import {getRankName} from '../../utils/rank';
import React from 'react';
import {Fade} from 'react-awesome-reveal';

interface TeammateProps {
    id: string;
    /** Shown until the API responds, or when it is unavailable. */
    name: string;
    rank: Rank;
    link?: string;
}

export const Teammate = ({id, name, rank, link}: TeammateProps) => {
  const {data} = useSWR<DiscordUser>('/user/'+ id, getData);
  const displayName = data?.name || name;

  const content = (
    <>
      <Avatar name={displayName} src={data?.avatar} size={'2xl'} />
      <Text fontSize={'md'} marginTop={4} marginBottom={2}>{displayName}</Text>
      <Text as={'span'} backgroundColor={rank} color={rank === Rank.HELPER ? 'dark.700' : 'white'} paddingX={3} fontSize={'sm'} rounded={'md'} paddingY={1} textTransform={'capitalize'}>
        {getRankName(rank)}
      </Text>
    </>
  );

  return (
    <Fade direction={'up'} triggerOnce={true}>
      {link ? (
        <Link href={link} isExternal transition={'all 0.2s'} _hover={{
          textDecoration: 'none',
          transform: 'scale(1.1)',
        }} display={'block'}>
          {content}
        </Link>
      ) : (
        <Box>{content}</Box>
      )}
    </Fade>
  );
};
