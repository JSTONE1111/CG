import { ethers, Signer } from 'ethers';
import { EthersAdapter } from '@gnosis.pm/safe-core-sdk';
import { CGCreateData } from './types';
import moment from 'moment';

export async function getWeb3(){
    // @ts-ignore
    if (window.ethereum) {
        // @ts-ignore
        await window.ethereum.request({ method: 'eth_requestAccounts' });
        // @ts-ignore
        const provider = new ethers.providers.Web3Provider(window.ethereum);
        const signer = await provider.getSigner();
        const account = await signer.getAddress();
        const ethersAdapter = new EthersAdapter({ethers,signer});

        return {account, ethersAdapter, signer};
    }
    return undefined;
}


export async function onAccountChange(
    signer: ethers.providers.JsonRpcSigner | undefined,
    callback: (data: { account: string; signer?: ethers.providers.JsonRpcSigner | undefined }) => any){
        // @ts-ignore
        window.ethereum.on('accountsChanged', function (accounts){
            const newData : {account: string; signer: ethers.providers.JsonRpcSigner | undefined} = {account: accounts[0], signer};
            callback(newData);
        });
    }

interface CommonGoodCreatedEvent {
    initialiser: string,
    newCommonGood: string,
    conditionDataId: string
}

export const deployCommonGood = async (provider: ethers.providers.Provider, signer: Signer, proxyAddress: string, data: CGCreateData): Promise<string> => {
    const abi = [
        "event CommonGoodCreated(address initialiser, address newCommonGood, bytes32 conditionDataId)",
        "function createCommonGood(address _judge, bytes32 _conditionDataId, uint _processDueTime, uint _minPledge, uint _minPledgeDueTime, address _pledgeToken)"
    ];

    const contract = new ethers.Contract(proxyAddress, abi, provider);

    const factory = contract.connect(signer);

    const conditionData = ethers.utils.arrayify(data.conditionDataId);
    const processDueTime = ethers.BigNumber.from(moment(data.processDueTime).unix());
    const minPledgeDueTime = ethers.BigNumber.from(moment(data.minPledgeDueTime).unix());
    const minPledge = ethers.BigNumber.from(data.minPledge);

    const tx = await factory.createCommonGood(data.judge, conditionData, processDueTime, minPledge, minPledgeDueTime, data.pledgeToken);
    const receipt = await tx.wait();
    
    const event = receipt?.events[0].args as CommonGoodCreatedEvent;
    const address = event.newCommonGood;
    
    return address;
}
    