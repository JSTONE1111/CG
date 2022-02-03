import React from 'react';
import ConnectAccountButton from '../components/ConnectAccountButton';
import Container from 'react-bootstrap/Container';
import { Row } from 'react-bootstrap';
import { QueryClient, QueryClientProvider } from 'react-query';
import { SubgraphCommonGoodItem } from './SubgraphCommonItem';
import { Link } from 'react-router-dom';
import { createClient as createSubgraphClient, useCommonGoodProcessesQuery, SubgraphDataProvider } from '@commongood/shared/data-access-subgraph';

const queryClient = new QueryClient();
const subgraphClient = createSubgraphClient();

const SubGraphList: React.VFC = () => {
  const { data, loading, error } = useCommonGoodProcessesQuery();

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

export const SubgraphCommonListScreen: React.VFC = () => (
  <QueryClientProvider client={queryClient}>
    <SubgraphDataProvider client={subgraphClient}>
      <Container>
        <Row className="mt-2 mb-4">
          <ConnectAccountButton />
        </Row>
        <SubGraphList />
        <Link to="/">Back</Link>
      </Container>
    </SubgraphDataProvider>
  </QueryClientProvider>
);
