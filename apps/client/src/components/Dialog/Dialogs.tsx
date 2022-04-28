import { observer } from 'mobx-react-lite';
import { useDialogStore, DialogType } from '../../context';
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
