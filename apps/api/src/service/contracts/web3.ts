import Web3 from "web3";
import { provider } from "web3-core";
import { Contract } from "web3-eth-contract";
import * as web3Utils from "web3-utils";
import CommonGoodAbi from "./artifacts/CommonGood.abi.json";
import CommonGoodFactoryAbi from "./artifacts/CommonGoodFactory.abi.json";
import PledgeTokenAbi from "./artifacts/PledgeToken.abi.json";

const {
  WEB3_NODE_PROVIDER: NODE_PROVIDER,
  COMMON_GOOD_FACTORY_ADDRESS: FACTORY_ADDRESS,
  COMMON_GOOD_PLEDGE_TOKEN_ADDRESS: PLEDGE_TOKEN_ADDRESS,
} = process.env;

export let web3;
export const startWeb3Service = (w3provider: provider = null): Web3 => {
  if (w3provider) {
    web3 = new Web3(w3provider);
  } else {
    web3 = new Web3(
      NODE_PROVIDER && NODE_PROVIDER?.startsWith("https")
        ? new Web3.providers.HttpProvider(NODE_PROVIDER, {
            keepAlive: false,
          })
        : new Web3.providers.WebsocketProvider(NODE_PROVIDER!)
    );
  }
  return web3;
};

export const getBlockCurrentTime = async (): Promise<string | number> => {
  const blockNum = await web3.eth.getBlockNumber();
  const block = await web3.eth.getBlock(blockNum);
  const currentTime: string | number = block.timestamp;

  return currentTime;
};

export const getPledgeTokenAddress = (): string => PLEDGE_TOKEN_ADDRESS!;

    export const getPledgeToken = (): Contract => {
  const abi = PledgeTokenAbi as web3Utils.AbiItem[];
  const pledgeTokenContract: Contract = new web3.eth.Contract(
    abi,
    PLEDGE_TOKEN_ADDRESS
  );

  return pledgeTokenContract;
};

export const getFactoryCommonGoodContract = (): Contract => {
  const abi = CommonGoodFactoryAbi as web3Utils.AbiItem[];
  const factoryContract: Contract = new web3.eth.Contract(abi, FACTORY_ADDRESS);

  return factoryContract;
};

export const getCommonGoodContract = (address: string): Contract => {
  const abi = CommonGoodAbi as web3Utils.AbiItem[];
  const commonGood: Contract = new web3.eth.Contract(
    abi,
    web3.utils.toChecksumAddress(address)
  );
  //   const commonGood: Contract = new web3.eth.Contract(abi, address);

  return commonGood;
};

// Deprecated
export const getLatestBlockGasLimit = async (): Promise<number> => {
  const gasLimit = (await web3.eth.getBlock("latest")).gasLimit;

  return gasLimit;
};
