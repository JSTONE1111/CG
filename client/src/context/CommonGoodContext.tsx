import Safe from '@gnosis.pm/safe-core-sdk';
import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { CommonGoodAPI } from '../api';

import { ethers } from 'ethers';
import { EthersAdapter } from '@gnosis.pm/safe-core-sdk';
import { Web3Context } from '../web3';
import { connectExistingSafe } from '../api/Safe';
import { CGGetResponse } from 'api/types';

type CommonGood = CGGetResponse & {
  safe: Safe | undefined;
  judges: string[];
  majority: number;
};

export interface CommonGoodState {
  state: CommonGood;
  useCommonGood: (address: string) => void;
  refresh: () => void;
}

const initialCommonGood: CommonGood = {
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
    objectives: ''
  },
  safe: undefined,
  judges: [''],
  majority: 0
};

const initialState: CommonGoodState = {
  state: initialCommonGood,
  useCommonGood: () => {
    /* Do nothing */
  },
  refresh: () => {
    /* Do nothing */
  }
};

export const CommonGoodContext = createContext(initialState);

export const CommonGoodContextProvider: React.FC = ({ children }) => {
  const [state, setState] = useState<CommonGood>(initialCommonGood);
  const [address, setAddress] = useState('');
  const { context: web3Context } = useContext(Web3Context);

  const fetchCommonGood = useCallback(async (): Promise<void> => {
    if (address) {
      let newState: CommonGood = initialCommonGood;
      const apiResponse = await CommonGoodAPI.get(address);
      if (apiResponse) {
        newState = { ...apiResponse, safe: undefined, judges: [apiResponse.judge], majority: 0 };
        setState(newState);
      }
    }
  }, [address]);

  useEffect(() => {
    fetchCommonGood();
  }, [fetchCommonGood]);

  const updateSafeContext = useCallback(async (): Promise<void> => {
    // Update safe
    const ethersProvider = web3Context.library;
    if (ethersProvider) {
      try {
        const signer = ethersProvider.getSigner();
        const ethersAdapter = new EthersAdapter({ ethers, signer });
        const newSafe = await connectExistingSafe(ethersAdapter, state.judge);
        state.safe = newSafe;
        setState((prev) => {
          const newState = { ...prev };
          newState.safe = newSafe;
          return newState;
        });
      } catch (err) {
        // Single judge
        setState((prev) => {
          const newState = { ...prev };
          newState.safe = undefined;
          return newState;
        });
      }
    }
  }, [state.judge, web3Context.library]);

  useEffect(() => {
    updateSafeContext();
  }, [updateSafeContext]);

  useEffect(() => {
    const get = async () => {
      if (state.safe) {
        const owners = await state.safe.getOwners();
        const threshold = await state.safe.getThreshold();
        setState((prev) => {
          const newState = { ...prev };
          newState.judges = owners;
          newState.majority = threshold;
          return newState;
        });
      } else {
        setState((prev) => {
          const newState = { ...prev };
          newState.judges = [state.judge];
          newState.majority = 1;
          return newState;
        });
      }
    };
    get();
  }, [state.safe, state.judge]);

  const useCommonGood = (address: string) => {
    setAddress(address);
  };

  const refresh = () => {
    fetchCommonGood();
  };

  const api: CommonGoodState = {
    state,
    useCommonGood,
    refresh
  };

  return <CommonGoodContext.Provider value={api}> {children} </CommonGoodContext.Provider>;
};
