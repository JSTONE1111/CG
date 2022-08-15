import { Flex } from '@chakra-ui/react';
import { useCommonGoodStore } from '@commongood/interface/components';
import { observer } from 'mobx-react-lite';
import { PledgeItem } from './PledgeItem';

export const PledgeHistoryList = observer(() => {
  const { pledgeHistory } = useCommonGoodStore();
  return (
    <Flex direction="column" gap="6">
      {pledgeHistory.map((pledge) => {
        return <PledgeItem key={pledge.id} pledge={pledge} />;
      })}
    </Flex>
  );
});
