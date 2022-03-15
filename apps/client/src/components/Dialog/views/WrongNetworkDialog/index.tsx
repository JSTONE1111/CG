import React from 'react';
import CloseIcon from '@mui/icons-material/Close';
import ReportIcon from '@mui/icons-material/Report';
import * as SC from './style';
import { Box } from '@mui/material';

interface WrongNetworkDialogProps {
  open: boolean;
  onClose: () => void;
}

export const WrongNetworkDialog: React.VFC<WrongNetworkDialogProps> = ({
  onClose,
  open,
}) => {
  return (
    <SC.Modal open={true} onClose={onClose}>
      <SC.ModalContent>
        <Box display="flex" alignItems="center">
          <SC.WarningIconWrapper>
            <ReportIcon />
          </SC.WarningIconWrapper>
          <SC.ModalTitle>Wrong Network</SC.ModalTitle>
        </Box>
        <SC.ModalDescription>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Bibendum
          tincidunt enim eget scelerisque sed. Nisl, aenean eget consequat
          felis.
        </SC.ModalDescription>
        <SC.CloseButton disableRipple onClick={onClose}>
          <CloseIcon />
        </SC.CloseButton>
      </SC.ModalContent>
    </SC.Modal>
  );
};
