import React from 'react';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import AppRouter from './router';
import { createApolloClient as createSubgraphApolloClient } from '@commongood/shared/data-access-subgraph';
import { ApolloProvider as SubgraphApolloProvider } from '@commongood/shared/data-access-subgraph/apollo';
import { env } from './env';
import { useReactScriptsIframeFix } from '@commongood/shared/react-utils';
import { RootStoreProvider } from './context/RootStoreContext';
import { Dialogs } from './components/Dialog/Dialogs';

const subgraphClient = createSubgraphApolloClient(env.REACT_APP_SUBGRAPH_URL);

const App = () => {
  useReactScriptsIframeFix({ skip: process.env.NODE_ENV !== 'development' });

  return (
    <SubgraphApolloProvider client={subgraphClient}>
      <RootStoreProvider>
        <AppRouter />
        <Dialogs />
      </RootStoreProvider>
      <ToastContainer />
    </SubgraphApolloProvider>
  );
};

export default App;
