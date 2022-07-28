import { Box, chakra, Container, Flex, Heading, Text } from '@chakra-ui/react';
import { useCommonGood } from '@commongood/interface/components';
import { CgNavbar } from '../Navbar';
import { Links } from './Links';
import { StatusBadge } from './styles';

export function Hero() {
  const cg = useCommonGood();
  return (
    <>
      <CgNavbar />
      <Container mt="8" variant="primary">
        <Flex>
          <Box flex="1">
            <StatusBadge />
            {/* TODO: make observable */}
            <Heading mt="6" color="black" fontSize="6xl">
              {cg.title}
            </Heading>
            {/* TODO: make observable */}
            <Text mt="2" color="black" fontSize="3xl">
              {cg.tagline}
            </Text>
            <Box h="5" mt="9" />
            <Links />
          </Box>
          {/* TODO: make observable */}
          <Box flex="1">
            {cg.mainPhotoUrl ? <ProjectImage src={cg.mainPhotoUrl} /> : null}
          </Box>
        </Flex>
      </Container>
    </>
  );
}

const ProjectImage = chakra('img', {
  baseStyle: {
    aspectRatio: '576 / 338',
    objectFit: 'cover',
    objectPosition: 'center',
    width: '100%',
  },
});
