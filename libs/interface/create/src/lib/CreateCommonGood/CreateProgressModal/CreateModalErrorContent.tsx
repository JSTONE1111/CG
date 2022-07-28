import { Text } from '@chakra-ui/react';

export const CreateModalErrorContent = ({ message }: { message: string }) => {
  return (
    <>
      <Text fontSize="3xl">❌</Text>
      <Text mt="8" color="red">{`${message}`}</Text>
    </>
  );
};
