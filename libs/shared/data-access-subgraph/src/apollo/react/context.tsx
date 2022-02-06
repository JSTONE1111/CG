import { ApolloContextValue } from '@apollo/client';
import invariant from '@apollo/client/node_modules/ts-invariant';
import { ApolloProviderProps } from '@apollo/client/react/context';
import { canUseSymbol } from '@apollo/client/utilities';
import * as React from 'react'

var contextKey = canUseSymbol
? Symbol.for('__APOLLO_SUBGRAPH_CONTEXT__')
: '__APOLLO_SUBGRAPH_CONTEXT__';

export function getApolloContext() {
  let context = (React.createContext as any)[contextKey] as React.Context<ApolloContextValue>;
  if (!context) {
    Object.defineProperty(React.createContext, contextKey, {
      value: context = React.createContext<ApolloContextValue>({}),
      enumerable: false,
      writable: false,
      configurable: true,
    });
    context.displayName = 'ApolloSubgraphContext';
  }
  return context;
}

export { getApolloContext as resetApolloContext };

export const ApolloProvider: React.FC<ApolloProviderProps<any>> = ({
  client,
  children
}) => {
  const ApolloContext = getApolloContext();
  return (
    <ApolloContext.Consumer>
      {(context: any = {}) => {
        if (client && context.client !== client) {
          context = Object.assign({}, context, { client });
        }

        invariant(
          context.client,
          'ApolloProvider for Subgraph was not passed a client instance. Make ' +
            'sure you pass in your client via the "client" prop.'
        );

        return (
          <ApolloContext.Provider value={context}>
            {children}
          </ApolloContext.Provider>
        );
      }}
    </ApolloContext.Consumer>
  );
}
