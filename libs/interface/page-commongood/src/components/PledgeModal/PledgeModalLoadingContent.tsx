import { Flex, Spinner, Text } from '@chakra-ui/react';

export function PledgeModalLoadingContent() {
  return (
    <Flex align="center" justify="center" direction="column" flex="1">
      <Spinner
        alignContent="center"
        minH="10"
        color="cyan.500"
        emptyColor="gray.200"
        size="xl"
        speed="0.65s"
        thickness="4px"
      />
      <Text mt="4" color="cyan.500" textAlign="center">
        Transaction Pending
      </Text>
    </Flex>
  );
}
