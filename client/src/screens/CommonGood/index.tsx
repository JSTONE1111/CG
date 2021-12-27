import { useContext, useEffect } from 'react';
import { useParams } from 'react-router';

import { CommonGoodState, CommonGoodContext } from 'context/CommonGoodContext';
import AppBar from 'components/AppBar';
import DataPanel from 'components/DataPanel';
import Tabs from 'components/Tabs';

const CommonGood = () => {
  const { id } = useParams<{ id: string }>();
  const commonGood: CommonGoodState = useContext(CommonGoodContext);

  useEffect(() => {
    commonGood.useCommonGood(id);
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
