import React from 'react';
import { observer } from 'mobx-react-lite';
import { Typography, Link } from '@mui/material';
import { LoadingButton } from '@mui/lab';
import { Link as RouterLink } from 'react-router-dom';
import { CommonGoodItemStore } from '@commongood/shared/stores';
import { Col, Row } from 'react-bootstrap';

export const CommonGoodItem: React.VFC<{ commonGood: CommonGoodItemStore }> =
  observer(({ commonGood: { record, getMetadataTask } }) => (
    <Row>
      <Col>
        <Link component={RouterLink} to={`/commons/${record.contractAddress}`}>
          <Typography variant="body1">{`${record.contractAddress}${
            getMetadataTask.isLoading
              ? ': Loading...'
              : getMetadataTask.error
              ? `: Failed ${getMetadataTask.error || 'unknown'}`
              : !getMetadataTask.data
              ? ''
              : `(${getMetadataTask.data?.judgeInfo?.address || ''}): ${
                  getMetadataTask.data?.title || 'unknown title'
                }`
          }`}</Typography>
        </Link>
      </Col>
      <Col>
        <LoadingButton
          loading={getMetadataTask.isLoading}
          disabled={getMetadataTask.isLoading}
          onClick={() => getMetadataTask.refetch()}
        >
          {getMetadataTask.isLoading
            ? 'Loading'
            : getMetadataTask.data
            ? 'Refresh'
            : 'Load'}
        </LoadingButton>
      </Col>
    </Row>
  ));
