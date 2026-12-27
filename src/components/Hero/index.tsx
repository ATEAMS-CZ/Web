import {Box, Button, Flex, Heading, Image, Text} from '@chakra-ui/react';
import {faDiscord} from '@fortawesome/free-brands-svg-icons';
import {FontAwesomeIcon} from '@fortawesome/react-fontawesome';
import React from 'react';
import {DISCORD_URL} from '../../constants/links';
import {loadCampfireScene} from '../../scenes/campfireScene';
import {loadLogosScene} from '../../scenes/logosScene';
import {AddServerButton} from '../AddServerButton';
import {HeroScene} from '../HeroScene';
import {NavLink} from '../NavLink';

const navigation = [
  {label: 'Servery', href: '#servery', loadScene: loadLogosScene},
  {label: 'Tým', href: '#tym', loadScene: loadCampfireScene},
];

export const Hero = () => (
  <Flex
    as={'header'}
    position={'relative'}
    flexDirection={'column'}
    minHeight={{md: '100vh'}}
    backgroundColor={'nether.800'}
    _before={{
      content: '""',
      position: 'absolute',
      inset: 0,
      zIndex: 1,
      background: {
        base: 'linear-gradient(rgba(12, 3, 4, .8), rgba(12, 3, 4, .6) 56px, rgba(12, 3, 4, 0) 130px), linear-gradient(rgba(16, 4, 5, 0) 190px, #100405 430px)',
        md: 'linear-gradient(rgba(12, 3, 4, .88), rgba(12, 3, 4, .7) 60px, rgba(12, 3, 4, 0) 170px), linear-gradient(90deg, rgba(12, 3, 4, .9), rgba(12, 3, 4, .78) calc(var(--chakra-space-page) + 460px), rgba(12, 3, 4, 0) calc(var(--chakra-space-page) + 780px))',
      },
    }}
    _after={{
      content: '""',
      position: 'absolute',
      zIndex: 1,
      insetX: 0,
      bottom: 0,
      height: {base: '120px', md: '340px'},
      background: 'linear-gradient(rgba(20, 5, 7, 0), #1a0709)',
    }}
  >
    <HeroScene />
    <Flex
      as={'nav'}
      position={'relative'}
      zIndex={3}
      flexWrap={'wrap'}
      alignItems={'center'}
      justifyContent={'space-between'}
      columnGap={8}
      paddingX={'page'}
      paddingTop={{base: 4, md: 6}}
      paddingBottom={{base: 2, md: 0}}
    >
      <Image src={'/assets/img/mark.webp'} alt={'ATEAMS'} width={'39px'} height={'40px'} />
      <Flex flexWrap={'wrap'} columnGap={{base: 5, md: 7}}>
        {navigation.map((item) => <NavLink key={item.href} {...item} />)}
        <AddServerButton />
      </Flex>
    </Flex>

    <Box
      position={'relative'}
      zIndex={3}
      marginTop={'auto'}
      paddingX={'page'}
      paddingTop={{base: '212px', md: '60px'}}
      paddingBottom={{base: '39vw', md: '160px', xl: '196px'}}
      pointerEvents={'none'}
      sx={{
        '& > *': {pointerEvents: 'auto'},
        '@media (min-width: 48em) and (max-height: 720px)': {
          paddingTop: '24px',
          paddingBottom: '150px',
        },
      }}
    >
      <Heading as={'h1'} fontSize={'clamp(60px, 8.4vw, 108px)'} lineHeight={1}>ATEAMS</Heading>
      <Text marginTop={4} maxWidth={'540px'} fontSize={'clamp(16px, 1.45vw, 18px)'} lineHeight={{base: 1.5, md: 1.6}}>
        Komunikace je základní kámen mezilidských vztahů, které následně utvářejí přátelství.
        Tohle je přesně ten důvod, proč jsme se rozhodli vytvořit Discord server spojující admin-týmy významných serverů naší Minecraftové scény.
        Cílem je propojit komunity z různých serverů, vzájemně si pomáhat v některých případech,
        sdílet své výtvory a zažít mnohdy srandu u hraní různých her.
      </Text>
      <Button
        as={'a'}
        href={DISCORD_URL}
        target={'_blank'}
        rel={'noopener noreferrer'}
        variant={'pixel'}
        marginTop={7}
        leftIcon={<FontAwesomeIcon icon={faDiscord} />}
      >
        Připojit se na Discord
      </Button>
    </Box>
  </Flex>
);
