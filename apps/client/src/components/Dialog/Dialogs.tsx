import { observer } from 'mobx-react-lite';
import { DialogType } from '../../context/DialogStore';
import { useDialogStore } from '../../context/RootStoreContext';
import { WrongNetworkDialog } from './views/WrongNetworkDialog';

export const Dialogs = observer(() => {
  const dialogStore = useDialogStore();
  if (!dialogStore.open) {
    return null;
  }
  if (dialogStore.dialog === DialogType.WRONG_NETWORK) {
    return <WrongNetworkDialog open onClose={() => dialogStore.close()} />;
  }
  return null;
});
