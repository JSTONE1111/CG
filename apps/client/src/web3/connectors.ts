import { InjectedConnector } from '@web3-react/injected-connector';

// const RPC_URLS: { [chainId: number]: string } = {
// 	1337: "ws://localhost:8545",
// }

// export const network = new NetworkConnector({
// 	urls: { 3: "https://ropsten.infura.io/v3/2b07ffe6591f40419b9f0dafc7ccddba" },
// 	defaultChainId: 3
// })

export const MetaMask = new InjectedConnector({
  supportedChainIds: [1, 3, 4, 5, 42, 1337],
});
