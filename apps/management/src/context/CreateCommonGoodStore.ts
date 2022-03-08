import { PledgeTokenInfo } from './../api/types';
import { flow, makeAutoObservable } from 'mobx';
// eslint-disable-next-line @nrwl/nx/enforce-module-boundaries
import { CommonGoodFactory__factory } from '@commongood/contracts/types';
import { CGCreateData } from '../api/types';
import { env } from '../env';
import * as API from '../api/CommonGood';
import moment from 'moment';
import { ethers } from 'ethers';
import { AccountConnection } from './AccountConnection';
import { log } from '../utils';

const COMMON_GOOD_FACTORY_ADDRESS = env.REACT_APP_COMMON_GOOD_FACTORY_ADDRESS;

interface CommonGoodCreatedEvent {
  initialiser: string;
  newCommonGood: string;
  conditionDataId: string;
}

/**
 *
 * @param signerOfProvider
 * @param commonGoodFactoryAddress
 * @param data
 * @returns the address of the new common good.
 */
const deployCommonGood = async (
  signer: ethers.Signer,
  commonGoodFactoryAddress: string,
  data: CGCreateData
): Promise<string> => {
  const commonGoodFactory = CommonGoodFactory__factory.connect(
    commonGoodFactoryAddress,
    // *must provider a signer not a provider*
    signer
  );
  const conditionData = ethers.utils.arrayify(data.conditionDataId);
  const processDueTime = ethers.BigNumber.from(data.processDueTime);
  const minPledgeDueTime = ethers.BigNumber.from(data.minPledgeDueTime);
  // TODO: this might clip:
  const minPledge = ethers.utils.parseUnits(
    `${data.minPledge}`,
    `${data.pledgeToken.decimals}`
  );
  const tx = await commonGoodFactory.createCommonGood(
    data.judge,
    conditionData,
    processDueTime,
    minPledge,
    minPledgeDueTime,
    data.pledgeToken.address
  );

  // TODO: remove this -- this is just an example of how ethers can subscribe to events on a contract...
  commonGoodFactory.on(
    'CommonGoodCreated(address,address,bytes32)',
    (...args) => {
      log('commonGoodFactory.on callback results:', args);
    }
  );

  const receipt = await tx.wait();

  return (receipt.events![0].args as unknown as CommonGoodCreatedEvent)
    .newCommonGood;
};

export type CreateCommonGoodForm = Omit<CGCreateData, 'pledgeToken'> & {
  pledgeTokenAddress: string;
};

export class CreateCommonGoodStore {
  accountConnection: AccountConnection;
  address?: string;
  done = false;
  creating = false;
  error?: unknown;
  pledgeTokens: PledgeTokenInfo[] = [
    {
      address: '0x4DBCdF9B62e891a7cec5A2568C3F4FAF9E8Abe2b',
      symbol: 'USDC',
      decimals: 6,
    },
  ];

  constructor(account: AccountConnection) {
    makeAutoObservable(this);
    this.accountConnection = account;
  }

  private deploy = async (data: CGCreateData) => {
    const { accountConnection: account } = this;
    return deployCommonGood(account.signer, COMMON_GOOD_FACTORY_ADDRESS, data);
  };
  private updateMetadata = async (data: CGCreateData) => {
    const { address } = this;
    if (address) {
      const meta = await API.createCommonGood(address, data);
      if (!meta) {
        throw new Error('Error saving metadata');
      }
    }
  };
  private toCGCreateData = ({
    pledgeTokenAddress,
    ...data
  }: CreateCommonGoodForm): CGCreateData => ({
    ...data,
    pledgeToken: this.getPledgeTokenInfo(pledgeTokenAddress)!,
  });

  submit = flow(function* (
    this: CreateCommonGoodStore,
    formData: CreateCommonGoodForm
  ) {
    if (this.creating) return;
    this.creating = true;
    try {
      const data = this.toCGCreateData(formData);
      this.address = yield this.deploy(data);
      this.updateMetadata(data);
      this.done = true;
    } catch (error) {
      this.error = error;
    }
    this.creating = false;
  });

  get initialValues(): CreateCommonGoodForm {
    return {
      owner: this.accountConnection.account,
      conditionDataId:
        '0x0000000000000000000000000000000000000000000000000000000000000123',
      processDueTime: moment().add(5, 'days').unix(),
      minPledgeDueTime: moment().add(2, 'minutes').unix(),
      minPledge: 0,
      judge: '',
      pledgeTokenAddress: this.defaultPledgeToken.address,
      metadata: {
        title: '',
        description: '',
        objectives: '',
        judgeInfo: [],
        projectChannel: '',
        initiatorInfo: '',
        suggestedPledgeAmounts: ['5', '10', '11', '21', '25', '58'],
      },
    };
  }
  get result() {
    if (this.done) {
      return `New CG deployed in address ${this.address}`;
    } else if (this.error) {
      if (typeof this.error === 'object' && 'message' in this.error) {
        return this.error['message'];
      }
      return `${this.error}`;
    }
    return null;
  }
  get defaultPledgeToken() {
    return this.pledgeTokens[0];
  }
  getPledgeTokenInfo = (address: string) => {
    return this.pledgeTokens.find(
      (pledgeToken) => pledgeToken.address === address
    );
  };

  getSymbol = (address: string) => this.getPledgeTokenInfo(address)?.symbol;
}
