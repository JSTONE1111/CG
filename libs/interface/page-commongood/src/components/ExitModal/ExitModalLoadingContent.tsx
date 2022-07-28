import { Spinner } from '@chakra-ui/react';

export function ExitModalLoadingContent() {
  return (
    <Spinner
      alignContent="center"
      minH="10"
      color="blue.500"
      emptyColor="gray.200"
      size="xl"
      speed="0.65s"
      thickness="4px"
    />
  );
}
