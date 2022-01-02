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
  const [found, setFound] = useState(false);
  const [state, setState] = useState<CGGetResponse>();

  useEffect(() => {
    CommonGoodAPI.get(id)
      .then((apiResponse) => {
        setState(apiResponse);
        setFound(true);
      })
      .catch(() => {
        setFound(false);
      });
  }, [id]);

  return found ? <CommonGoodComponent address={id} state={state} /> : <h1>Not Found!</h1>;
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
