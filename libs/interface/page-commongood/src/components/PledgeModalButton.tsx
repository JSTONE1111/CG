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
import { PledgeModalSwitch } from './PledgeModal';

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
    pledgeStore.task.reset();
  }, []);

  return (
    <>
      <Button
        h="14"
        px="20"
        color={pledgeStore.userCanPledge ? 'white' : 'gray.800'}
        fontSize="xl"
        borderRadius="70px"
        shadow="0px 1px 15px rgba(0, 0, 0, 0.15);"
        colorScheme={pledgeStore.userCanPledge ? 'cyan' : 'gray'}
        isDisabled={!pledgeStore.userCanPledge}
        isLoading={pledgeStore.task.isLoading}
        loadingText={pledgeStore.status}
        onClick={() => onPress()}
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
