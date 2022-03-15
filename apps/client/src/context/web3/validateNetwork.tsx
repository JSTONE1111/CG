import { ExternalProvider } from '@ethersproject/providers';
import { ethers } from 'ethers';
import { env } from '../../env';
import { DialogType } from '../DialogStore';
import { rootStore } from '../RootStoreContext';

export async function validateNetwork({
  provider,
}: {
  provider: ExternalProvider;
}) {
  const ethersProvider = new ethers.providers.Web3Provider(provider);
  const network = await ethersProvider.getNetwork();
  if (network.chainId !== parseInt(env.REACT_APP_API_URL_CHAIN_ID, 10)) {
    rootStore.dialogStore.show(DialogType.WRONG_NETWORK);
    throw new Error('Unsupported chain');
  }
}
