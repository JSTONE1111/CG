import React, { useContext, useEffect, useState } from 'react';
import { useParams } from 'react-router';

import { CommonGoodContext } from '../../context/CommonGoodContext';
import AppBar from '../../components/AppBar';
import DataPanel from '../../components/DataPanel';
import Tabs from '../../components/Tabs';
import { CommonGoodAPI } from '../../api';
import { CGGetResponse } from '../../api/types';
import { usePrevious } from '../../hooks/usePrevious';
import { useCommonGoodProcessQuery } from '../../generated/subgraph';
import { usePledgeToken } from '../../hooks/usePledgeToken';

export const CommonGoodScreen = () => {
  const { id } = useParams<{ id: string }>();
  const { updateState } = useContext(CommonGoodContext);
  const { loading: commongoodSgLoading } = useCommonGoodProcessQuery({
    skip: !id,
    variables: { id: (id || '').toLowerCase() },
  });
  const pledgeToken = usePledgeToken();
  const [state, setState] = useState<
    CGGetResponse | 'Loading...' | 'Not Found'
  >('Loading...');

  useEffect(() => {
    CommonGoodAPI.get(id!)
      .then((apiResponse) => {
        setState(apiResponse);
        updateState(id!, apiResponse);
      })
      .catch(() => {
        setState('Not Found');
      });
  }, [id, updateState]);

  const isLoading =
    commongoodSgLoading || state === 'Loading...' || !pledgeToken?.symbol;

  return typeof state === 'string' || id === undefined || isLoading ? (
    <h1>{isLoading ? 'Loading...' : state}</h1>
  ) : (
    <CommonGoodComponent address={id} state={state} />
  );
};

const CommonGoodComponent: React.VFC<{
  address: string;
  state: CGGetResponse | undefined;
}> = ({ address, state }) => {
  const commonGood = useContext(CommonGoodContext);
  const prevState = usePrevious(state);
  const prevAddress = usePrevious(address);
  useEffect(() => {
    if ((state !== prevState || address !== prevAddress) && state)
      commonGood.updateState(address, state);
  }, [prevState, state, address, prevAddress, commonGood]);

  return (
    <>
      <AppBar />
      <DataPanel />
      <Tabs />
    </>
  );
};
