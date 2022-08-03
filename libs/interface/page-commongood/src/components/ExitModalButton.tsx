import { useCallback } from 'react';
import { observer } from 'mobx-react-lite';
import { Button, useDisclosure } from '@chakra-ui/react';
import { ExitModal } from './ExitModal';
import {
  useCommonGoodStore,
  useRootStore,
} from '@commongood/interface/components';

export const ExitModalButton = observer(() => {
  const { accountStore } = useRootStore();
  const { exitStore } = useCommonGoodStore();
  const exitModal = useDisclosure();

  const onPress = useCallback(() => {
    if (exitStore.userCanExit) {
      exitModal.onOpen();
    }
  }, []);

  if (!exitStore.userCanExit) {
    return null;
  }

  function onClose() {
    if (exitStore.task.isLoading) {
      return;
    }
    exitModal.onClose();
  }

  return (
    <>
      <Button
        px="12"
        color="white"
        colorScheme="cyan"
        onClick={() => onPress()}
        rounded="3xl"
      >
        Exit
      </Button>
      <ExitModal
        isOpen={exitModal.isOpen && accountStore.connected}
        onClose={onClose}
      />
    </>
  );
});
