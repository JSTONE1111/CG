import React from 'react';
import {
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalHeader,
  ModalOverlay,
} from '@chakra-ui/react';
import { observer } from 'mobx-react-lite';
import { useCommonGoodStore } from '@commongood/interface/components';
import { ExitModalLoadingContent } from './ExitModalLoadingContent';
import { ExitModalErrorContent } from './ExitModalErrorContent';
import { ExitModalFormContent } from './ExitModalFormContent';

export interface ExitModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ExitModal: React.FC<ExitModalProps> = observer(
  ({ isOpen, onClose }) => {
    const { exitStore } = useCommonGoodStore();
    return (
      <Modal isOpen={isOpen} onClose={onClose} size="xl">
        <ModalOverlay />
        <ModalContent>
          <ModalHeader>Redeem your fund back</ModalHeader>
          <ModalCloseButton />
          <ModalBody alignSelf="center" display="flex" minH="340px">
            {exitStore.task.isLoading ? (
              <ExitModalLoadingContent />
            ) : exitStore.task.isError ? (
              <ExitModalErrorContent />
            ) : (
              <ExitModalFormContent />
            )}
          </ModalBody>
        </ModalContent>
      </Modal>
    );
  }
);
