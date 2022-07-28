import React from 'react';
import {
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalOverlay,
  ThemeProvider,
} from '@chakra-ui/react';
import { themeV2 } from '@commongood/interface/theme';
import { CreateModalSwitch } from './CreateModalSwitch';

export interface ProgressModalProps {
  isOpen: boolean;
  onClose: () => void;
}
export const CreateProgressModal: React.FC<ProgressModalProps> = ({
  isOpen,
  onClose,
}) => {
  return (
    <ThemeProvider theme={themeV2}>
      <Modal isOpen={isOpen} onClose={onClose} size="lg">
        <ModalOverlay />
        <ModalContent>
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
            <CreateModalSwitch />
          </ModalBody>
        </ModalContent>
      </Modal>
    </ThemeProvider>
  );
};
