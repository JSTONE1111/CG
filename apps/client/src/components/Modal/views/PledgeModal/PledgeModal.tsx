import { useContext } from 'react';
import { Observer } from 'mobx-react-lite';
import { ModalContext, useCommonGood } from '../../../../context';
import { CloseIcon, DonateIcon } from './images';
import * as SC from './style';
import { PledgeForm } from './PledgeForm';

export const PledgeModal = () => {
  const modalContext = useContext(ModalContext);
  const commonGood = useCommonGood();

  function onModalClose() {
    // Prevent the modal from closing if the form is submitting
    // if (pledgeForm.formState.isSubmitting) {
    //   return;
    // }
    modalContext.handleClose();
  }
  return (
    <SC.PledgeModal open={modalContext.open} onClose={onModalClose}>
      <SC.ModalContent>
        <SC.ModalLeftPanel>
          <SC.ModalGutter>
            <SC.PledgeFrame>
              <SC.PledgeHeader>
                <DonateIcon />
                <SC.PledgeKey>Pledge to this project</SC.PledgeKey>
              </SC.PledgeHeader>
            </SC.PledgeFrame>
            <PledgeForm />
          </SC.ModalGutter>
        </SC.ModalLeftPanel>
        <SC.ModalSeparator />
        <SC.ModalRightPanel>
          <SC.CloseButton onClick={onModalClose}>
            <CloseIcon />
          </SC.CloseButton>
          <SC.ModalGutter>
            <Observer>
              {() => (
                <SC.ModalMetaTitle>
                  {commonGood.metadata.title}
                </SC.ModalMetaTitle>
              )}
            </Observer>
            <SC.ModalMetaSubTitle>General Description</SC.ModalMetaSubTitle>
            <Observer>
              {() => (
                <SC.ModalMetaText>
                  {commonGood.metadata.description}
                </SC.ModalMetaText>
              )}
            </Observer>
            <SC.ModalMetaSubTitle>Objectives</SC.ModalMetaSubTitle>
            <Observer>
              {() => (
                <SC.ModalMetaText>
                  {commonGood.metadata.objectives}
                </SC.ModalMetaText>
              )}
            </Observer>
          </SC.ModalGutter>
        </SC.ModalRightPanel>
      </SC.ModalContent>
    </SC.PledgeModal>
  );
};
