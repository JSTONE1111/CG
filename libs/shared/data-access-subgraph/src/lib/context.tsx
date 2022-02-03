import { ApolloClient, NormalizedCacheObject } from '@apollo/client';
import * as React from 'react';

export const SubgraphDataContext = React.createContext<ApolloClient<NormalizedCacheObject> | undefined>(undefined);

export const SubgraphDataProvider: React.FC<{ client: ApolloClient<NormalizedCacheObject> }> = ({ children, client }) => {
  return (
    <SubgraphDataContext.Provider value={client}>
      {children}
    </SubgraphDataContext.Provider>
  );
};
