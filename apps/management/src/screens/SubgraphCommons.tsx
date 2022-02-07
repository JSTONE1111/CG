import React from 'react';
import ConnectAccountButton from '../components/ConnectAccountButton';
import Container from 'react-bootstrap/Container';
import { Row } from 'react-bootstrap';
import { QueryClient, QueryClientProvider } from 'react-query';
import { SubgraphCommonGoodItem } from './SubgraphCommonItem';
import { Link } from 'react-router-dom';
import { createApolloClient as createSubgraphApolloClient } from '@commongood/shared/data-access-subgraph';
import { ApolloProvider as SubgraphApolloProvider } from '@commongood/shared/data-access-subgraph/apollo';
import { useCommonGoodProcessesQuery } from '../generated/subgraph';
import { env } from '../env';

const queryClient = new QueryClient();
const subgraphClient = createSubgraphApolloClient(env.REACT_APP_SUBGRAPH_URL);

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
    <SubgraphApolloProvider client={subgraphClient}>
      <Container>
        <Row className="mt-2 mb-4">
          <ConnectAccountButton />
        </Row>
        <SubGraphList />
        <Link to="/">Back</Link>
      </Container>
    </SubgraphApolloProvider>
  </QueryClientProvider>
);
