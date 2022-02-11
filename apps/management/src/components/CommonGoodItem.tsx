import React from 'react';
import { observer } from 'mobx-react-lite';
import { Typography, Link } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import { CommonGood } from '../context/CommonGoodsStore';

export const CommonGoodItem: React.VFC<{ commonGood: CommonGood }> = observer(
  ({ commonGood }) => (
    <Link
      component={RouterLink}
      to={`/commons/${commonGood.subgraph.contractAddress}`}
    >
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
    </Link>
  )
);
