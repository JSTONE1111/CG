import React, { useEffect } from 'react';
import { observer } from 'mobx-react-lite';
import { useCommonGoodsStore } from '../context';
import { CommonGoodItem } from './CommonGoodItem';

export const CommonGoodsList: React.VFC = observer(() => {
  const store = useCommonGoodsStore();
  useEffect(() => {
    store.getCommonGoodsTask.refetch();
  }, [store.getCommonGoodsTask, store.getCommonGoodsTask.refetch]);

  if (store.getCommonGoodsTask.isLoading) {
    return <p>{'Loading...'}</p>;
  } else if (store.getCommonGoodsTask.isError) {
    return <p>{`Error: ${store.getCommonGoodsTask.error}`}</p>;
  } else if (
    !store.getCommonGoodsTask.data ||
    store.getCommonGoodsTask.data.length === 0
  ) {
    return <p>No Commons</p>;
  } else {
    return (
      <>
        {store.getCommonGoodsTask.data.map((commonGood) => (
          <CommonGoodItem commonGood={commonGood} key={commonGood.address} />
        ))}
      </>
    );
  }
});
