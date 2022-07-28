import { Text } from '@chakra-ui/react';
import { useEffect } from 'react';
import { useCommonGoodStore } from '@commongood/interface/components';

export function PledgeModalErrorContent() {
  const {
    pledgeStore: { task },
  } = useCommonGoodStore();
  useEffect(() => () => task.reset(), [task.reset]);
  return <Text>{`${task.error}`}</Text>;
}
