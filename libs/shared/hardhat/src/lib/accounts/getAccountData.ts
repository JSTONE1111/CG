import { mnemonicToSeed } from 'bip39';
import { privateToAddress } from 'ethereumjs-util';
// import { hdkey } from 'ethereumjs-wallet';
import { Wallet } from 'ethers';

// import { debugLog } from './debug';

// export const getAccountData = async (
//   mnemonic: string
// ): Promise<{ address: string; wallet: Wallet }> => {
//   // debugLog('mnemonic', mnemonic);
//   const seed = await mnemonicToSeed(mnemonic);
//   // debugLog('seed', seed);
//   const hdwallet = hdkey.fromMasterSeed(seed);
//   const walletHdPath = "m/44'/60'/0'/0/";
//   const accountIndex = 0;
//   const fullPath = walletHdPath + accountIndex.toString();
//   // debugLog('fullPath', fullPath);
//   const wallet = hdwallet.derivePath(fullPath).getWallet();
//   const privateKey = `0x${wallet.getPrivateKey().toString('hex')}`;
//   // debugLog('privateKey', privateKey);
//   const address = `0x${privateToAddress(wallet.getPrivateKey()).toString(
//     'hex'
//   )}`;

//   return { address, wallet: Wallet.fromMnemonic(mnemonic, fullPath) };
// };
