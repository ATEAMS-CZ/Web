import {Box, BoxProps, Heading, Text} from '@chakra-ui/react';
import React from 'react';

interface SectionTitleProps extends Omit<BoxProps, 'title'> {
  title: string;
  subtitle: React.ReactNode;
}

export const SectionTitle = ({title, subtitle, ...props}: SectionTitleProps) => (
  <Box textShadow={'0 2px 0 #0b0708'} {...props}>
    <Heading fontSize={'clamp(30px, 4.3vw, 55px)'} lineHeight={1.05} textShadow={'0 4px 0 #0b0708'}>{title}</Heading>
    <Text marginTop={2} maxWidth={'640px'} fontSize={'clamp(15px, 1.45vw, 18px)'} lineHeight={1.5}>{subtitle}</Text>
  </Box>
);
