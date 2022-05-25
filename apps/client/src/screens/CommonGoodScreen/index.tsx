import * as React from 'react';
import { useParams } from 'react-router';
import { observer, useLocalObservable } from 'mobx-react-lite';
import AppBar from '../../components/CommonGoodScreen/AppBar';
import DataPanel from '../../components/DataPanel';
import { Tabs } from '../../components/Tabs';
import { CommonGoodStoreProvider } from '../../context';
import { CommonGoodStore } from '@commongood/shared/stores';
import { env } from '../../env';

declare global {
  interface Window {
    commonGoodStore?: CommonGoodStore;
  }
}

export const CommonGoodScreen = observer(() => {
  const { address } = useParams<{ address: string }>();
  const commonGoodStore = useLocalObservable(
    () => new CommonGoodStore(address!, env.REACT_APP_IPFS_GATEWAY_HOST)
  );

  if (!commonGoodStore) {
    return <h1>Not Found</h1>;
  }

  React.useEffect(() => {
    window.commonGoodStore = commonGoodStore;
    if (address) {
      commonGoodStore.address = address;
      const fetchPromise = commonGoodStore.fetch();
      return () => {
        window.commonGoodStore = undefined;
        fetchPromise.cancel();
      };
    }
    return () => {
      window.commonGoodStore = undefined;
    };
  }, [commonGoodStore, address]);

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
        <AppBar />
        <DataPanel />
        <Tabs />
      </CommonGoodStoreProvider>
    );
  }

  return <h1>Loading...</h1>;
});
