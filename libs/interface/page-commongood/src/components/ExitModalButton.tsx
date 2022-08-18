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
  const { exitStore, commonGood } = useCommonGoodStore();
  const exitModal = useDisclosure();

  const onPress = useCallback(() => {
    if (exitStore.userCanExit) {
      exitModal.onOpen();
    }
  }, []);

  if (!commonGood.failed) {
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
        h="14"
        px="8"
        color="black"
        fontSize="xl"
        fontWeight="500"
        borderRadius="70px"
        shadow="0px 1px 15px rgba(0, 0, 0, 0.15);"
        colorScheme={exitStore.userCanExit ? 'white' : 'gray'}
        isDisabled={!exitStore.userCanExit}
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
