import { Flex } from '@chakra-ui/react';
import { useCommonGoodStore } from '@commongood/interface/components';
import { PledgeItem } from './PledgeItem';

export const Pledges = () => {
  const { pledgeHistory } = useCommonGoodStore();
  return (
    <Flex direction="column" gap="6">
      {pledgeHistory.map((pledge) => {
        return <PledgeItem key={pledge.id} pledge={pledge} />;
      })}
    </Flex>
  );
};
