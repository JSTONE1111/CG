import React, { createContext, useState } from 'react';

interface ModalState {
  handleOpen: () => void;
  handleClose: () => void;
  open: boolean;
}

const initialModalState: ModalState = {
  handleOpen: () => {
    /* do nothing */
  },
  handleClose: () => {
    /* do nothing */
  },
  open: false,
};

export const ModalContext = createContext(initialModalState);

export const ModalContextProvider = ({
  children,
}: {
  children: React.ReactElement;
}) => {
  const [open, setOpen] = useState(false);
  const handleOpen = () => {
    setOpen(true);
  };
  const handleClose = () => {
    setOpen(false);
  };

  const modal: ModalState = {
    handleOpen,
    handleClose,
    open,
  };

  return (
    <ModalContext.Provider value={modal}> {children} </ModalContext.Provider>
  );
};
