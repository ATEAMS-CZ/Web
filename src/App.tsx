import * as React from 'react';
import {
  Box, Button,
  ChakraProvider, Divider, Flex, Link, Text,
} from '@chakra-ui/react';
import {Header} from './components/Header';
import {theme} from './theme';
import {Server} from './components/Server';
import {Teammate} from './components/Teammate';
import {Rank} from './enums/Rank';
import {Section} from './components/Section';
import {FontAwesomeIcon} from '@fortawesome/react-fontawesome';
import {faDiscord, faGithub} from '@fortawesome/free-brands-svg-icons';
import {faEnvelope, faPlus} from '@fortawesome/free-solid-svg-icons';
import {Fade} from 'react-awesome-reveal';

export const App = () => {
  return (
    <ChakraProvider theme={theme}>
      <Header />
      <Flex background={'dark.700'} flexDirection={'column'} gap={24}>
        <Section title={'Minecraft servery'} id={'servery'} subtitle={'Členové admin-týmů všech těchto serverů mohou mít na Discord serveru přidělenou roli podle toho, na jakém serveru působí.'}>
          <Flex justifyContent={'center'} gap={12} flexWrap={'wrap'} maxWidth={'700px'} margin={'50px auto 0px auto'}>
            <Server imgKey={'trenend'} name={'Trenend'} website={'https://trenend.eu/'} />
            <Server imgKey={'basicland'} name={'BasicLand'} website={'https://basicland.cz/'} />
            <Server imgKey={'minicraft'} name={'Minicraft.cz'} website={'https://minicraft.cz/'} />
            <Server imgKey={'kastrolcraft'} name={'KastrolCraft.cz'} website={'https://kastrolcraft.cz/'} />
            <Server imgKey={'mythara'} name={'Mythara.cz'} website={'https://mythara.cz/'} />
            <Server imgKey={'czech-survival'} name={'Czech-Survival.cz'} website={'https://czech-survival.cz/'} />
            <Server imgKey={'minehub'} name={'MineHub.cz'} website={'https://minehub.cz/'} />
          </Flex>

          <Fade direction={'up'} triggerOnce={true}>
            <Button as={'a'} href={'https://docs.google.com/forms/d/e/1FAIpQLSf5Igw_euENs9LtnXFRO7bcUKfZRQapvJylUOEGCnZMDECGhg/viewform'} target={'_blank'} rel={'noopener noreferrer'} variant={'outline'} marginTop={8} colorScheme={'red'} leftIcon={<FontAwesomeIcon icon={faPlus} />}>Přidat server</Button>

            <Divider margin={'50px auto'} width={'80px'} backgroundColor={'brand.100'} borderColor={'brand.100'} opacity={1} height={1} rounded={'md'} />
          </Fade>
        </Section>

        <Section title={'Tým stojící za ATEAMS'} id={'tym'} subtitle={
          <>
                  Všichni dělají svou práci dobrovolně pro komunitu <Text as={'span'} color={'red.500'}>❤</Text>
          </>
        }>
          <Flex justifyContent={'center'} gap={12} flexWrap={'wrap'} maxWidth={'700px'} margin={'50px auto 0px auto'}>
            <Teammate id={'512620748708380683'} name={'fjuro'} rank={Rank.MANAGER} />
            <Teammate id={'535708984959827978'} name={'gggedr.lol'} rank={Rank.WEB_MASTER} link={'https://vladimirurik.com/'}/>
            <Teammate id={'284973303032971264'} name={'zortik_official'} rank={Rank.DEVELOPER} link={'https://laby.net/@ZorTik'}/>
            <Teammate id={'485434705903222805'} name={'cybooo'} rank={Rank.DEVELOPER} link={'https://cybo.dev/'}/>
            <Teammate id={'442680903555350539'} name={'_onlyari_'} rank={Rank.HELPER} link={'https://laby.net/@_OnlyAri_'} />
            <Teammate id={'706933274098008175'} name={'ajskjuu'} rank={Rank.HELPER} link={'https://laby.net/@iSquu'}/>
            <Teammate id={'207576945779539968'} name={'mirayi'} rank={Rank.HELPER} link={'https://laby.net/@Mirayi_'}/>
            <Teammate id={'261525552014426114'} name={'kolegadragan'} rank={Rank.HELPER} link={'https://github.com/VaclavKlima'}/>
            <Teammate id={'529425908222918656'} name={'cocowolffy'} rank={Rank.HELPER} link={'https://laby.net/@CocoWolffy'}/>
          </Flex>
        </Section>

        <Flex as={'footer'} justifyContent={'center'} padding={8} marginTop={24} textAlign={'center'}>
          <Box>
            <Flex justifyContent={'center'} marginBottom={4} gap={4} fontSize={'2xl'}>
              <Link href={'https://discord.com/invite/9QkwCR2'} aria-label={'ATEAMS.cz Discord'} isExternal>
                <FontAwesomeIcon icon={faDiscord} />
              </Link>
              <Link href={'https://github.com/ATEAMS-CZ'} aria-label={'ATEAMS.cz GitHub'} isExternal>
                <FontAwesomeIcon icon={faGithub} />
              </Link>
              <Link href={'mailto:management@ateams.cz'} aria-label={'ATEAMS.cz Email'}>
                <FontAwesomeIcon icon={faEnvelope} />
              </Link>
            </Flex>
            <Text>© ATEAMS {new Date().getFullYear()}</Text>
            <Text> Nejsme spojeni s Mojang AB</Text>
          </Box>
        </Flex>
      </Flex>
    </ChakraProvider>
  );
};
