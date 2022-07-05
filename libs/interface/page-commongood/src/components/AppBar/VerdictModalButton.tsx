import * as SC from './style';
import { VerdictModal } from '../Modal';
import { observer } from 'mobx-react-lite';
import {
  ModalContext,
  ModalContextProvider,
} from '../../contexts/ModalContext';
import { useCommonGoodStore } from '@commongood/interface/components';

export const VerdictModalButton = observer(() => {
  const { verdictStore } = useCommonGoodStore();

  if (!verdictStore.canPassVerdict) {
    return null;
  }

  return (
    <ModalContextProvider>
      <>
        <ModalContext.Consumer>
          {({ handleOpen }) => (
            <SC.PledgeButton
              variant="contained"
              onClick={() => {
                handleOpen();
              }}
            >
              Verdict
            </SC.PledgeButton>
          )}
        </ModalContext.Consumer>
        <VerdictModal />
      </>
    </ModalContextProvider>
  );
});
