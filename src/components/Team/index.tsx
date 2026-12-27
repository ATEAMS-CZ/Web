import {Box, List, Text} from '@chakra-ui/react';
import React, {useRef} from 'react';
import {team} from '../../data/team';
import {useWavePreload} from '../../hooks/useWave';
import {retina} from '../../utils/retina';
import {LavaDrips} from '../LavaDrips';
import {LavaFalls} from '../LavaFalls';
import {SceneGlow} from '../SceneGlow';
import {SectionTitle} from '../SectionTitle';
import {Stage} from '../Stage';
import {Teammate, TEAMMATE_WIDTH} from '../Teammate';

const memberKeys = team.map(({key}) => key);

export const Team = () => {
  const listRef = useRef<HTMLUListElement>(null);
  useWavePreload(listRef, memberKeys);

  return (
    <Stage as={'section'} isLazy layerStyle={'netherrack'} overflow={'hidden'}>
      <SectionTitle
        id={'tym'}
        title={'Tým stojící za ATEAMS'}
        subtitle={<>Všichni dělají svou práci dobrovolně pro komunitu <Text as={'span'} color={'brand.300'}>❤</Text></>}
        paddingX={'page'}
        paddingTop={24}
        paddingBottom={10}
      />
      <List
        ref={listRef}
        position={'relative'}
        display={{base: 'grid', xl: 'block'}}
        gridTemplateColumns={'repeat(3, minmax(0, 1fr))'}
        rowGap={6}
        maxWidth={{base: '640px', xl: 'none'}}
        height={{xl: '448px'}}
        marginX={'auto'}
        paddingX={{base: 2, xl: 0}}
        paddingBottom={{base: 12, xl: 0}}
        backgroundImage={{xl: retina('/assets/scenes/cave')}}
        backgroundPosition={'50% 0'}
        backgroundSize={'2560px auto'}
        sx={{'--unit': '1px'}}
      >
        <Box as={'li'} display={{base: 'none', xl: 'block'}} aria-hidden>
          <Box position={'absolute'} top={0} left={'50%'} width={'2560px'} height={'448px'} marginLeft={'-1280px'}>
            <LavaFalls scene={'cave'} />
          </Box>
          <SceneGlow scene={'scenes/cave'} backgroundPosition={'50% 0'} backgroundSize={'2560px auto'} />
          <LavaDrips scene={'cave'} />
        </Box>
        {team.map((member, index) => <Teammate key={member.key} member={member} index={index} offset={(index - (team.length - 1) / 2) * TEAMMATE_WIDTH} />)}
      </List>
    </Stage>
  );
};
