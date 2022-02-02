import React from 'react';
import ConnectAccountButton from '../components/ConnectAccountButton';
import Container from 'react-bootstrap/Container';
import { Row } from 'react-bootstrap';
import { QueryClient, QueryClientProvider } from 'react-query';
import { withCGSubgraphProvider, useSubgraph } from '../subgraph';
import { SubgraphCommonGoodItem } from './SubgraphCommonItem';
import { Link } from 'react-router-dom';

const queryClient = new QueryClient();

const SubGraphList: React.VFC = () => {
  const { data, loading, error } = useSubgraph();

  if (data) {
    console.log(
      'common goods',
      data.commonGoodProcesses.map((f) => f)
    );
  }

  return loading ? (
    <p>LOADING</p>
  ) : !data ? (
    error ? (
      <p>{`Error: ${error}`}</p>
    ) : (
      <p>No Commons</p>
    )
  ) : (
    <ul>
      {data.commonGoodProcesses.map((commonGood) => (
        <SubgraphCommonGoodItem cg={commonGood} key={commonGood.id} />
      ))}
    </ul>
  );
};

export const SubgraphCommonListScreen: React.VFC = withCGSubgraphProvider(
  () => (
    <QueryClientProvider client={queryClient}>
      <Container>
        <Row className="mt-2 mb-4">
          <ConnectAccountButton />
        </Row>
        <SubGraphList />
        <Link to="/">Back</Link>
      </Container>
    </QueryClientProvider>
  )
);
