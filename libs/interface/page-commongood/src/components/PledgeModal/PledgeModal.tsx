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
      <ModalContent minH="530px">
        <ModalHeader>Pledge to Project</ModalHeader>
        <ModalCloseButton />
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
  );
};
