import { Flex, Heading, Box, Button } from '@chakra-ui/react';
import Link from 'next/link';

export function Hero() {
  return (
    <Flex align="center" direction="column" py="20">
      <Heading as="h1" textAlign="center" size="2xl">
        <Box as="span" fontWeight="400">
          Welcome to{' '}
        </Box>
        Common
        <Box as="span" fontWeight="400">
          Good
        </Box>
      </Heading>
      <Heading mt="4" fontWeight="400" textAlign="center">
        Pay for success
      </Heading>
      <Link href="/create" passHref>
        <Button as="a" mt="16" px="12" colorScheme="blackButton">
          Create Project
        </Button>
      </Link>
    </Flex>
  );
}
