import {ChakraProvider} from '@chakra-ui/react';
import * as React from 'react';
import {Footer} from './components/Footer';
import {Hero} from './components/Hero';
import {Servers} from './components/Servers';
import {Team} from './components/Team';
import {useHashScroll} from './hooks/useHashScroll';
import {theme} from './theme';

export const App = () => {
  useHashScroll();

  return (
    <ChakraProvider theme={theme}>
      <Hero />
      <main>
        <Servers />
        <Team />
      </main>
      <Footer />
    </ChakraProvider>
  );
};
