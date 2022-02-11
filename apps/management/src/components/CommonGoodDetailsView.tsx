import React from 'react';
import { Typography } from '@mui/material';
import { CommonGood } from '../context/CommonGoodsStore';
import { observer } from 'mobx-react-lite';

export const CommonGoodDetailsView: React.VFC<{ commonGood: CommonGood }> =
  observer(({ commonGood }) => (
    <>
      <Typography variant="body1">{`${commonGood.subgraph.contractAddress.substring(
        0,
        4
      )}: ${
        commonGood.refreshing
          ? 'Loading...'
          : !commonGood.data
          ? `Failed ${commonGood.error || 'unknown'}`
          : commonGood.data.metadata?.title || 'unknown title'
      }`}</Typography>
      {Object.entries({
        ...commonGood.subgraph,
        ...commonGood.data,
      }).map(([key, value]) => (
        <Typography key={key} variant="body1">{`${key}: ${value}`}</Typography>
      ))}
    </>
  ));
