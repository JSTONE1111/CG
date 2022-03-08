import React from 'react';
import { Link } from 'react-router-dom';
import ConnectAccountButton from '../components/ConnectAccountButton';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import { CreateCommonGood } from '../components/CreateCG';

export const CreateCommonGoodScreen: React.VFC = () => {
  return (
    <div>
      <Container>
        <Row className="mt-2 mb-4">
          <ConnectAccountButton />
        </Row>
        <Link to="/">Back</Link>
        <Row className="mb-4">
          <CreateCommonGood />
        </Row>
      </Container>
    </div>
  );
};
