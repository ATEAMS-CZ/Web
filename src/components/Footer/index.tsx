import {Box, Flex, Link, Text} from '@chakra-ui/react';
import {faDiscord, faGithub} from '@fortawesome/free-brands-svg-icons';
import {faEnvelope} from '@fortawesome/free-solid-svg-icons';
import React from 'react';
import {DISCORD_URL, EMAIL_URL, GITHUB_URL, MAINTAINER_URL, TEXTURES_LICENSE_URL, TEXTURES_URL} from '../../constants/links';
import {EMBER_COLORS} from '../../constants/particles';
import {retina} from '../../utils/retina';
import {FooterSign, FooterSignProps} from '../FooterSign';
import {LavaDrips} from '../LavaDrips';
import {LavaFalls} from '../LavaFalls';
import {LavaLake} from '../LavaLake';
import {Mobs} from '../Mobs';
import {Particles} from '../Particles';
import {SceneGlow} from '../SceneGlow';
import {Stage} from '../Stage';
import {StriderTaxi} from '../StriderTaxi';

const signs: FooterSignProps[] = [
  {label: 'Discord', href: DISCORD_URL, icon: faDiscord, carrier: 'strider', left: -183.2, top: 121, tilt: -3},
  {label: 'GitHub', href: GITHUB_URL, icon: faGithub, carrier: 'ghast', left: 0, top: 205, tilt: 2},
  {label: 'E-mail', href: EMAIL_URL, icon: faEnvelope, carrier: 'piglin', left: 183.2, top: 116, tilt: 3},
];

export const Footer = () => (
  <Stage as={'footer'} isLazy layerStyle={'netherrack'} overflow={'hidden'}>
    <Box
      position={'relative'}
      height={{base: '195px', md: '336px'}}
      backgroundImage={retina('/assets/footer/scene')}
      backgroundPosition={'50% 100%'}
      backgroundRepeat={'repeat-x'}
      backgroundSize={{base: '1484.8px auto', md: '2560px auto'}}
    >
      <Box
        position={'absolute'}
        bottom={0}
        left={'50%'}
        width={'2560px'}
        height={'336px'}
        marginLeft={'-1280px'}
        transform={{base: 'scale(.58)', md: 'none'}}
        transformOrigin={'50% 100%'}
        sx={{'--unit': '1px'}}
      >
        <LavaFalls scene={'footer'} />
        <LavaLake />
        <SceneGlow scene={'footer/scene'} backgroundSize={'100% 100%'} />
        <LavaDrips scene={'footer'} />
        <Particles insetX={0} bottom={'20px'} height={'90px'} colors={EMBER_COLORS} count={48} distance={190} drift={40} />
        <Mobs scene={'footer'} />
        <StriderTaxi />
        {signs.map((sign) => <FooterSign key={sign.label} {...sign} />)}
      </Box>
    </Box>
    <Flex
      layerStyle={'bedrock'}
      flexWrap={'wrap'}
      justifyContent={'center'}
      columnGap={6}
      paddingX={'page'}
      paddingY={3}
      fontSize={'14px'}
      textAlign={'center'}
      textShadow={'0 2px 0 #000'}
    >
      <Text>© ATEAMS 2020 - {new Date().getFullYear()}</Text>
      <Text>Nejsme spojeni s Mojang AB</Text>
      <Text>
        Textury bloků a mobů: <Link href={TEXTURES_URL} isExternal textDecoration={'underline'}>Faithful 32x</Link> (<Link href={TEXTURES_LICENSE_URL} isExternal textDecoration={'underline'}>licence</Link>)
      </Text>
      <Text>
        Web crafted by <Link href={MAINTAINER_URL} isExternal textDecoration={'underline'}>Vladimír Urík</Link>
      </Text>
    </Flex>
  </Stage>
);
