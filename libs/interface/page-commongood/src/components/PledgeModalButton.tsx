import { useCallback } from 'react';
import { observer } from 'mobx-react-lite';
import { Button, useDisclosure } from '@chakra-ui/react';
import { PledgeModal } from './PledgeModal';
import { useCommonGoodStore } from '@commongood/interface/components';

const PledgeButton = observer<{ onPress: () => void }>(({ onPress }) => {
  const { pledgeStore } = useCommonGoodStore();
  return (
    <Button
      px="12"
      color="white"
      colorScheme="cyan"
      disabled={false}
      isLoading={pledgeStore.task.isLoading}
      loadingText={pledgeStore.status}
      onClick={() => onPress()}
      rounded="3xl"
    >
      Pledge Now
    </Button>
  );
});
export const PledgeModalButton = observer(() => {
  const pledgeModal = useDisclosure();

  const onPress = useCallback(() => {
    pledgeModal.onOpen();
  }, []);

  return (
    <>
      <PledgeButton onPress={onPress} />
      <PledgeModal isOpen={pledgeModal.isOpen} onClose={pledgeModal.onClose} />
    </>
  );
});
