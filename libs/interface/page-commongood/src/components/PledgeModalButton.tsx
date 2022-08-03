import { useCallback } from 'react';
import { observer } from 'mobx-react-lite';
import {
  Button,
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalHeader,
  ModalOverlay,
  useDisclosure,
} from '@chakra-ui/react';
import { useCommonGoodStore } from '@commongood/interface/components';
import { PledgeModalSwitch } from './PledgeModal/PledgeModalSwitch';

export const PledgeModalButton = observer(() => {
  const { pledgeStore } = useCommonGoodStore();
  const pledgeModal = useDisclosure();

  const onPress = useCallback(() => {
    if (!pledgeStore.accountStore.connected) {
      pledgeStore.accountStore.connect();
    } else {
      pledgeModal.onOpen();
    }
  }, []);

  const onClose = useCallback(() => {
    if (pledgeStore.task.isLoading) {
      return;
    }
    pledgeModal.onClose();
  }, []);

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
      <Modal isOpen={pledgeModal.isOpen} onClose={onClose} size="xl">
        <ModalOverlay />
        <ModalContent minH="530px">
          <ModalHeader>Pledge to Project</ModalHeader>
          {!pledgeStore.task.isLoading ? <ModalCloseButton /> : null}
          <ModalBody
            alignItems="center"
            justifyContent="center"
            flexDir="column"
            alignSelf="center"
            display="flex"
            minH="300px"
            wordBreak="break-word"
            overflowWrap="break-word"
          >
            <PledgeModalSwitch />
          </ModalBody>
        </ModalContent>
      </Modal>
    </>
  );
});
