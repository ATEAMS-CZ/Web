import {List} from '@chakra-ui/react';
import React from 'react';
import {servers} from '../../data/servers';
import {retina} from '../../utils/retina';
import {Enderman} from '../Enderman';
import {LavaDrips} from '../LavaDrips';
import {Mobs} from '../Mobs';
import {SceneGlow} from '../SceneGlow';
import {SectionTitle} from '../SectionTitle';
import {Server} from '../Server';
import {Stage} from '../Stage';

export const Servers = () => (
  <Stage
    as={'section'}
    position={'relative'}
    zIndex={2}
    height={{md: 'calc(1408 * var(--unit))'}}
    marginTop={{base: '-50vw', md: 'calc(-320 * var(--unit))'}}
    marginBottom={{base: '-13vw', md: 'calc(-100 * var(--unit))'}}
    backgroundImage={{base: retina('/assets/scenes/servers-mobile'), md: retina('/assets/scenes/servers')}}
    backgroundPosition={'50% 0'}
    backgroundRepeat={{base: 'no-repeat', md: 'repeat-x'}}
    backgroundSize={{base: '100% auto', md: 'calc(2560 * var(--unit)) auto'}}
    sx={{
      'overflowX': 'clip',
      '--unit': {base: 'calc(100vw / 800)', md: '.7px', xl: '1px'},
      '--logo-size': {base: '88px', md: 'calc(140 * var(--unit))'},
      'aspectRatio': {base: '800 / 2880', md: 'auto'},
    }}
  >
    <SceneGlow scene={'scenes/servers-mobile'} display={{md: 'none'}} backgroundSize={'100% auto'} backgroundRepeat={'no-repeat'} />
    <SceneGlow
      scene={'scenes/servers'}
      display={{base: 'none', md: 'block'}}
      backgroundPosition={'50% 0'}
      backgroundRepeat={'repeat-x'}
      backgroundSize={'calc(2560 * var(--unit)) auto'}
    />
    <LavaDrips scene={'mobile'} display={{md: 'none'}} />
    <LavaDrips scene={'servers'} display={{base: 'none', md: 'block'}} />
    <SectionTitle
      id={'servery'}
      title={'Minecraft servery'}
      subtitle={'Členové admin-týmů všech těchto serverů mohou mít na Discord serveru přidělenou roli podle toho, na jakém serveru působí.'}
      position={'absolute'}
      top={{base: '14.31%', md: 'calc(338 * var(--unit))'}}
      left={'page'}
      right={'18px'}
      scrollMarginTop={12}
    />
    <Mobs scene={'mobile'} display={{md: 'none'}} />
    <Mobs scene={'servers'} display={{base: 'none', md: 'block'}} />
    <Enderman />
    <List>
      {servers.map((server, index) => <Server key={server.name} index={index} {...server} />)}
    </List>
  </Stage>
);
