import {
  ModalContextProvider,
  ModalContext,
  useAccountStore,
  useCommonGood,
} from '../../../context';
import * as SC from './style';
import { PledgeModal } from '../../Modal/views/PledgeModal';
import { observer } from 'mobx-react-lite';

export const PledgeModalButton = observer(() => {
  const accountStore = useAccountStore();
  const commonGood = useCommonGood();
  if (accountStore.connected && commonGood.isRaising) {
    return (
      <ModalContextProvider>
        <>
          <ModalContext.Consumer>
            {({ handleOpen }) => (
              <SC.PledgeButton variant="contained" onClick={handleOpen}>
                Pledge To This Project
              </SC.PledgeButton>
            )}
          </ModalContext.Consumer>
          <PledgeModal />
        </>
      </ModalContextProvider>
    );
  }
  return null;
});
