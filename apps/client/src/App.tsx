import React from 'react';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import AppRouter from './router';
import { createApolloClient as createSubgraphApolloClient } from '@commongood/shared/data-access-subgraph';
import { ApolloProvider as SubgraphApolloProvider } from '@commongood/shared/data-access-subgraph/apollo';
import { env } from './env';

const subgraphClient = createSubgraphApolloClient(env.REACT_APP_SUBGRAPH_URL);

const App = () => {
  React.useEffect(() => {
    // Solution for https://stackoverflow.com/questions/70721056/transparent-iframe-blocks-mouse-event-when-using-react-scripts-start
    if (process.env.NODE_ENV === 'development') {
      setInterval(() => {
        const blockingIframe =
          document.querySelector<HTMLIFrameElement>('body > iframe');
        if (blockingIframe?.style?.zIndex === '2147483647') {
          document.body.removeChild(blockingIframe);
        }
      }, 1000);
    }
  }, []);

  return (
    <SubgraphApolloProvider client={subgraphClient}>
      <AppRouter />
      <ToastContainer />
    </SubgraphApolloProvider>
  );
};

export default App;
