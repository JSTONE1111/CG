import * as SC from './style';
import { observer } from 'mobx-react-lite';
import {
  ModalContext,
  ModalContextProvider,
} from '../../contexts/ModalContext';
import { PledgeModal } from '../Modal';
import { useCommonGoodStore } from '@commongood/interface/components';

export const PledgeModalButton = observer(() => {
  const { pledgeStore, userPledges } = useCommonGoodStore();
  if (pledgeStore.userCanPledge) {
    return (
      <ModalContextProvider>
        <>
          <ModalContext.Consumer>
            {({ handleOpen }) => (
              <SC.PledgeButton variant="contained" onClick={handleOpen}>
                {userPledges.length === 0
                  ? 'Pledge To This Project'
                  : 'Pledge more'}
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
