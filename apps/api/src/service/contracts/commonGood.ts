import { Contract, EventData } from 'web3-eth-contract';
import { formatCreateCommonGoodInput } from './formatters';
import { CreateCommonGoodInput } from './types';
import { CGContractData } from '../../types';
import * as web3Service from './web3';

// Get on chain data for a common good process
// TODO: Should be a query to the subgraph
export const getCommonGood = async (
  address: string
): Promise<CGContractData | undefined> => {
  const contract: Contract = web3Service.getCommonGoodContract(address);
  const creationEvent = await getCommonGoodCreationLogs(address);
  if (!creationEvent) return;
  const status = parseInt(await contract.methods.status().call(), 10);
  const judge = await contract.methods.judge().call();
  const processDueTime = parseInt(
    await contract.methods.processDueTime().call(),
    10
  );
  const minPledge = await contract.methods.minPledge().call();
  const minPledgeDueTime = parseInt(
    await contract.methods.minPledgeDueTime().call(),
    10
  );
  const totalPledge = await contract.methods.totalPledge().call();
  const pledgeTokenAddress = await contract.methods.pledgeToken().call();
  const pledgeTokenContract = web3Service.getPledgeToken(pledgeTokenAddress);
  const pledgeTokenSymbol = await pledgeTokenContract.methods.symbol().call();
  const pledgeTokenDecimals = await pledgeTokenContract.methods
    .decimals()
    .call();

  return {
    status,
    judge,
    initialiser: creationEvent.initialiser,
    processDueTime: processDueTime,
    minPledge,
    minPledgeDueTime: minPledgeDueTime,
    totalPledge: totalPledge,
    pledgeToken: {
      address: pledgeTokenAddress,
      symbol: pledgeTokenSymbol,
      decimals: parseInt(pledgeTokenDecimals, 10),
    },
  };
};

// Deprecated
export const createCommonGood = async (
  i: CreateCommonGoodInput
): Promise<any> => {
  try {
    const formattedInput = formatCreateCommonGoodInput(i);
    const {
      owner,
      conditionDataId,
      processDueTime,
      minPledgeDueTime,
      minPledge,
      judge,
    } = formattedInput;
    const nonce = await web3Service.web3.eth.getTransactionCount(owner);
    const factoryContract: Contract =
      web3Service.getFactoryCommonGoodContract();
    const pledgeTokenAddress = getPledgeTokenAddress();
    const gasLimit = await web3Service.getLatestBlockGasLimit();
    const response = await factoryContract.methods
      .createCommonGood(
        judge, //address
        conditionDataId, //bytes32
        processDueTime, //uint256
        minPledge, //uint256
        minPledgeDueTime, //uint256
        pledgeTokenAddress //address
      )
      .send({ from: owner, nonce: nonce, gasLimit, gasPrice: 10000000000 });

    return response;
  } catch (err) {
    console.error('Error in createCommonGood', err);
    return;
  }
};

// Deprecated
export const judgeSuccess = async (
  winnerAddress: string,
  contractAddress: string
): Promise<void> => {
  try {
    const contract: Contract =
      web3Service.getCommonGoodContract(contractAddress);
    const response = await contract.methods.judgeSuccess(winnerAddress);

    return response;
  } catch (err) {
    console.error('Error in pledge', err);
  }
};

// Deprecated
export const withdrawPledge = async (
  contractAddress: string
): Promise<void> => {
  try {
    const contract: Contract =
      web3Service.getCommonGoodContract(contractAddress);
    const response = await contract.methods.withrawPledge().call();

    return response;
  } catch (err) {
    console.error('Error in pledge', err);
  }
};

// Deprecated
export const amountPledged = async (contractAddress: string): Promise<void> => {
  try {
    const contract: Contract =
      web3Service.getCommonGoodContract(contractAddress);
    const response = await contract.methods.totalPledge().call();

    return response;
  } catch (err) {
    console.error('Error in pledge', err);
  }
};

// Deprecated
export const isProcessTimedOut = async (
  contractAddress: string
): Promise<void> => {
  try {
    const contract: Contract =
      web3Service.getCommonGoodContract(contractAddress);
    const response = await contract.methods.timeOutProcess().call();

    return response;
  } catch (err) {
    console.error('Error in pledge', err);
  }
};

// Deprecated
export const isMinPledgeTimedOut = async (
  contractAddress: string
): Promise<void> => {
  try {
    const contract: Contract =
      web3Service.getCommonGoodContract(contractAddress);
    const response = await contract.methods.timeOutMinPledge().call();

    return response;
  } catch (err) {
    console.error('Error in pledge', err);
  }
};

interface CommonGoodCreationEvent {
  initialiser: string;
  address: string;
}

// Scan blocks for common good creation events
// TODO: Replace with a query to the subgraph
const getCommonGoodCreationLogs = async (
  address: string
): Promise<CommonGoodCreationEvent | undefined> => {
  const factory = web3Service.getFactoryCommonGoodContract();
  const events = await factory.getPastEvents('CommonGoodCreated', {
    fromBlock: 0,
    toBlock: 'latest',
  });
  const data: CommonGoodCreationEvent | undefined = events
    .map((c: EventData) => ({
      initialiser: c?.returnValues?.initialiser,
      address: c?.returnValues?.newCommonGood,
    }))
    .find((e) => e?.address.toLowerCase() === address.toLowerCase());

  return data;
};

// Deprecated
const getPledgeTokenAddress = (): string => {
  const pledgeToken: Contract = web3Service.getPledgeToken(
    process.env.COMMON_GOOD_PLEDGE_TOKEN_ADDRESS!
  );
  const pledgeTokenAddress = pledgeToken?.options?.address;

  return pledgeTokenAddress;
};
