import React from 'react';
import {
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalHeader,
  ModalOverlay,
} from '@chakra-ui/react';
import { PledgeModalSwitch } from './PledgeModalSwitch';

export interface PledgeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PledgeModal: React.FC<PledgeModalProps> = ({
  isOpen,
  onClose,
}) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} size="xl">
      <ModalOverlay />
      <ModalContent>
        <ModalHeader>Pledge to Project</ModalHeader>
        <ModalCloseButton />
        <ModalBody
          alignSelf="center"
          wordBreak="break-word"
          overflowWrap="break-word"
          minInlineSize="20"
        >
          <PledgeModalSwitch />
        </ModalBody>
      </ModalContent>
    </Modal>
  );
};
