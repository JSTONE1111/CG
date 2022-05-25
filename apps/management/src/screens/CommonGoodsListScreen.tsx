import React from 'react';
import ConnectAccountButton from '../components/ConnectAccountButton';
import Container from 'react-bootstrap/Container';
import { Row } from 'react-bootstrap';
import { Link as RouterLink } from 'react-router-dom';
import { CommonGoodsList } from '../components/CommonGoodsList';

const Back = () => <RouterLink to="/">Back</RouterLink>;

export const CommonGoodsListScreen: React.VFC = () => (
  <Container>
    <Row className="mt-2 mb-4">
      <ConnectAccountButton />
    </Row>
    <Back />
    <CommonGoodsList />
  </Container>
);
