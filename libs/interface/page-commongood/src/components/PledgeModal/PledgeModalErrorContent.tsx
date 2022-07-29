import { Text, Flex } from '@chakra-ui/react';
import { useEffect } from 'react';
import { useCommonGoodStore } from '@commongood/interface/components';

export function PledgeModalErrorContent() {
  const {
    pledgeStore: { task },
  } = useCommonGoodStore();
  useEffect(() => () => task.reset(), [task.reset]);
  return (
    <Flex align="center" justify="center" direction="column" flex="1">
      <Text fontSize="3xl">❌</Text>
      <Text mt="8" color="red">{`${task.error}`}</Text>
    </Flex>
  );
}
