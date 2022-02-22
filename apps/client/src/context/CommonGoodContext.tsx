import Safe from '@gnosis.pm/safe-core-sdk';
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from 'react';
import { CommonGoodAPI } from '../api';

import { ethers } from 'ethers';
import { EthersAdapter } from '@gnosis.pm/safe-core-sdk';
import { Web3Context } from '../web3';
import { connectExistingSafe } from '../api/Safe';
import { CGGetResponse } from '../api/types';

export interface CommonGood {
  data: CGGetResponse;
  address: string;
  safe: Safe | undefined;
  judges: string[];
  majority: number;

  updateState: (address: string, state: CGGetResponse) => void;
  refresh: () => void;
}

const emptyData = {
  status: '',
  judge: '',
  processDueTime: 0,
  minPledge: 0,
  minPledgeDueTime: 0,
  totalPledge: 0,
  initialiser: '',
  metadata: {
    title: '',
    description: '',
    objectives: '',
  },
  pledgeToken: {
    address: '',
    symbol: '',
    decimals: 0,
  },
};

const initialCommonGood: CommonGood = {
  data: emptyData,
  address: '',
  safe: undefined,
  judges: [''],
  majority: 0,

  updateState: () => {
    /* Do nothing */
  },
  refresh: () => {
    /* Do nothing */
  },
};

export const CommonGoodContext = createContext(initialCommonGood);

export const CommonGoodContextProvider: React.FC = ({ children }) => {
  const [data, setData] = useState<CGGetResponse>(emptyData);
  const [address, setAddress] = useState('');
  const [safe, setSafe] = useState<Safe>();
  const [judges, setJudges] = useState(['']);
  const [majority, setMajority] = useState(0);

  const { context: web3Context } = useContext(Web3Context);

  const fetchData = useCallback(async (): Promise<void> => {
    if (address) {
      const apiResponse = await CommonGoodAPI.get(address);
      setData(apiResponse);
    }
  }, [address]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const updateSafeContext = useCallback(async (): Promise<void> => {
    // Update safe
    const ethersProvider = web3Context.library;
    if (ethersProvider) {
      try {
        const signer = ethersProvider.getSigner();
        const ethersAdapter = new EthersAdapter({ ethers, signer });
        const newSafe = await connectExistingSafe(ethersAdapter, data.judge);
        setSafe(newSafe);
      } catch (err) {
        // Single judge
        setSafe(undefined);
      }
    }
  }, [data.judge, web3Context.library]);

  useEffect(() => {
    updateSafeContext();
  }, [updateSafeContext]);

  useEffect(() => {
    const get = async () => {
      if (safe) {
        const owners = await safe.getOwners();
        const threshold = await safe.getThreshold();
        setJudges(owners);
        setMajority(threshold);
      } else {
        setJudges([data.judge]);
        setMajority(1);
      }
    };
    get();
  }, [safe, data.judge]);

  const updateState = useCallback((address: string, state: CGGetResponse) => {
    setAddress(address);
    setData(state);
  }, []);

  const refresh = () => {
    fetchData();
  };

  const commonGood: CommonGood = {
    data,
    address,
    safe,
    judges,
    majority,
    updateState,
    refresh,
  };

  return (
    <CommonGoodContext.Provider value={commonGood}>
      {' '}
      {children}{' '}
    </CommonGoodContext.Provider>
  );
};
