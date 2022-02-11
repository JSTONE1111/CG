import React from 'react';
import { observer } from 'mobx-react-lite';
import { useCommonGoodStore } from '../context/CommonGoodsStore';
import { CommonGoodItem } from './CommonGoodItem';

export const SubGraphCommonGoodsList: React.VFC = observer(() => {
  const { commonGoods, loading, error } = useCommonGoodStore();
  return loading ? (
    <p>{'Loading...'}</p>
  ) : commonGoods.length === 0 ? (
    error ? (
      <p>{`Error: ${error}`}</p>
    ) : (
      <p>No Commons</p>
    )
  ) : (
    <>
      {commonGoods.map((commonGood) => (
        <CommonGoodItem
          commonGood={commonGood}
          key={commonGood.subgraph.contractAddress}
        />
      ))}
    </>
  );
});
