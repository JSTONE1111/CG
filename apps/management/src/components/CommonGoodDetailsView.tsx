import React from 'react';
import { Typography, Link, Container } from '@mui/material';
import { observer } from 'mobx-react-lite';
import { CommonGoodStore } from '../context';
import ReactJson from 'react-json-view-ts';
import { toJS } from 'mobx';
import { env } from '../env';

export const CommonGoodDetailsView: React.VFC<{ commonGood: CommonGoodStore }> =
  observer(({ commonGood }) => {
    const text = `${commonGood.subgraph.contractAddress.substring(0, 4)}: ${
      commonGood.refreshing
        ? 'Loading...'
        : !commonGood.data
        ? `Failed ${commonGood.error || 'unknown'}`
        : commonGood.data.metadata?.title || 'unknown title'
    }`;
    return (
      <Container>
        <Link
          href={`${env.REACT_APP_CLIENT_URL}/common-good/${commonGood.subgraph.contractAddress}`}
        >
          Show Live
        </Link>
        <Typography variant="body1">{text}</Typography>
        <ReactJson src={toJS(commonGood)} />
      </Container>
    );
  });
