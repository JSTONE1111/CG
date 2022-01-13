import React, { useContext, useEffect, useState } from 'react';
import { useParams } from 'react-router';

import { CommonGoodContext } from 'context/CommonGoodContext';
import AppBar from 'components/AppBar';
import DataPanel from 'components/DataPanel';
import Tabs from 'components/Tabs';
import { CommonGoodAPI } from 'api';
import { CGGetResponse } from 'api/types';

const CommonGood = () => {
  const { id } = useParams<{ id: string }>();
  const [state, setState] = useState<CGGetResponse | 'Loading...' | 'Not Found'>('Loading...');

  useEffect(() => {
    CommonGoodAPI.get(id)
      .then((apiResponse) => {
        setState(apiResponse);
      })
      .catch(() => {
        setState('Not Found');
      });
  }, [id]);
  return typeof state === 'string' ? <h1>{state}</h1> : <CommonGoodComponent address={id} state={state} />;
};

const CommonGoodComponent: React.VFC<{ address: string; state: CGGetResponse | undefined }> = ({ address, state }) => {
  const commonGood = useContext(CommonGoodContext);

  useEffect(() => {
    if (state) commonGood.updateState(address, state);
  });

  return (
    <>
      <AppBar />
      <DataPanel />
      <Tabs />
    </>
  );
};

export default CommonGood;
