import React from 'react';
import { Container } from '@mui/material';
import { Row } from 'react-bootstrap';
import { useParams } from 'react-router-dom';
import { Link as RouterLink } from 'react-router-dom';
import { CommonGoodStoreProvider } from '../context';
import { observer, useLocalObservable } from 'mobx-react-lite';
import ConnectAccountButton from '../components/ConnectAccountButton';
import { CommonGoodDetailsView } from '../components/CommonGoodDetailsView';
import { CommonGoodStore } from '@commongood/shared/stores';
import { env } from '../env';

const Back = () => <RouterLink to="/commons">Back</RouterLink>;
declare global {
  interface Window {
    commonGoodStore?: CommonGoodStore;
  }
}

export const CommonGoodScreen: React.VFC = observer(() => {
  const params = useParams();
  const commonGoodStore = useLocalObservable(
    () => new CommonGoodStore(params.id!, env.REACT_APP_IPFS_GATEWAY_HOST)
  );

  React.useEffect(() => {
    window.commonGoodStore = commonGoodStore;
    if (params.id) {
      commonGoodStore.address = params.id;
      const fetchPromise = commonGoodStore.fetch();
      return () => {
        window.commonGoodStore = undefined;
        fetchPromise.cancel();
      };
    }
    return () => {
      window.commonGoodStore = undefined;
    };
  }, [commonGoodStore, params.id]);

  if (!commonGoodStore) {
    return <h1>Not Found</h1>;
  }

  const { commonGoodTask } = commonGoodStore;
  if (commonGoodTask.isError) {
    let message = 'Not Found';
    if (commonGoodTask.error instanceof Error) {
      message = commonGoodTask.error.message;
    }
    return <h1>{message}</h1>;
  }
  if (commonGoodTask.isSuccess) {
    return (
      <CommonGoodStoreProvider store={commonGoodStore}>
        <Container>
          <Row className="mt-2 mb-4">
            <ConnectAccountButton />
          </Row>
          <Back />
          <CommonGoodDetailsView />
        </Container>
      </CommonGoodStoreProvider>
    );
  }

  return <h1>Loading...</h1>;
});
