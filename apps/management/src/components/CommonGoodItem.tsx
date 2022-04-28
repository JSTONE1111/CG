import React from 'react';
import { observer } from 'mobx-react-lite';
import { Typography, Link } from '@mui/material';
import { LoadingButton } from '@mui/lab';
import { Link as RouterLink } from 'react-router-dom';
import { CommonGoodStore } from '../context';
import { Col, Row } from 'react-bootstrap';

export const CommonGoodItem: React.VFC<{ commonGood: CommonGoodStore }> =
  observer(({ commonGood }) => (
    <Row>
      <Col>
        <Link
          component={RouterLink}
          to={`/commons/${commonGood.subgraph.contractAddress}`}
        >
          <Typography variant="body1">{`${commonGood.subgraph.contractAddress}${
            commonGood.refreshing
              ? ': Loading...'
              : commonGood.error
              ? `: Failed ${commonGood.error || 'unknown'}`
              : !commonGood.data
              ? ''
              : `(${commonGood.data.metadata.judgeInfo?.length || 0}): ${
                  commonGood.data.metadata?.title || 'unknown title'
                }`
          }`}</Typography>
        </Link>
      </Col>
      <Col>
        <LoadingButton
          loading={commonGood.refreshing}
          disabled={commonGood.refreshing}
          onClick={() => commonGood.refresh()}
        >
          {commonGood.refreshing
            ? 'Loading'
            : commonGood.data
            ? 'Refresh'
            : 'Load'}
        </LoadingButton>
      </Col>
    </Row>
  ));
