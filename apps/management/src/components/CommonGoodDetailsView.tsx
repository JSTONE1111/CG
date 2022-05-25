import React from 'react';
import { Typography, Link, Container } from '@mui/material';
import { observer } from 'mobx-react-lite';
import ReactJson from 'react-json-view-ts';
import { toJS } from 'mobx';
import { env } from '../env';
import { useCommonGoodStore } from '../context';

export const CommonGoodDetailsView = observer(() => {
  const commonGoodStore = useCommonGoodStore();
  const text = `${commonGoodStore?.address.substring(0, 4)}: ${
    commonGoodStore.commonGoodTask.isLoading
      ? 'Loading...'
      : !commonGoodStore.commonGoodTask.data
      ? `Failed ${commonGoodStore.commonGoodTask.error || 'unknown'}`
      : commonGoodStore.commonGoodTask.data.metadata?.title || 'unknown title'
  }`;

  return (
    <Container>
      <Link
        href={`${env.REACT_APP_CLIENT_URL}/common-good/${commonGoodStore.address}`}
      >
        Show Live
      </Link>
      <Typography variant="body1">{text}</Typography>
      <ReactJson src={toJS(commonGoodStore.commonGoodTask.data || {})} />
    </Container>
  );
});
