import { useCallback } from 'react';
import { observer } from 'mobx-react-lite';
import { Button, useDisclosure } from '@chakra-ui/react';
import { PledgeModal } from './PledgeModal';
import { useCommonGoodStore } from '@commongood/interface/components';

export const PledgeModalButton = observer(() => {
  const { pledgeStore } = useCommonGoodStore();
  const pledgeModal = useDisclosure();

  const onPress = useCallback(() => {
    pledgeModal.onOpen();
  }, []);

  function onClose() {
    if (pledgeStore.task.isLoading) {
      return;
    }
    pledgeModal.onClose();
  }

  return (
    <>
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
      <PledgeModal isOpen={pledgeModal.isOpen} onClose={onClose} />
    </>
  );
});
