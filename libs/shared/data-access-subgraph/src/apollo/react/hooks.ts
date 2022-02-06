import * as React from 'react';
import {
  DocumentNode,
  OperationVariables,
  SubscriptionHookOptions,
  SubscriptionResult,
  TypedDocumentNode,
  useSubscription as apolloUseSubscription,
  useQuery as apolloUseQuery,
  useLazyQuery as apolloUseLazyQuery,
  useMutation as apolloUseMuation,
  QueryHookOptions,
  QueryResult,
  LazyQueryHookOptions,
  QueryTuple,
  ApolloClient,
  ApolloCache,
  DefaultContext,
  MutationTuple,
  MutationHookOptions,
} from '@apollo/client';
import { getApolloContext } from './context';
import invariant from '@apollo/client/node_modules/ts-invariant';

export function useSubscription<TData = any, TVariables = OperationVariables>(
  subscription: DocumentNode | TypedDocumentNode<TData, TVariables>,
  options?: SubscriptionHookOptions<TData, TVariables>
): SubscriptionResult<TData, any> {
  const { client } = React.useContext(getApolloContext());
  return apolloUseSubscription(subscription, { client, ...options });
}

export function useQuery<TData = any, TVariables = OperationVariables>(
  query: DocumentNode | TypedDocumentNode<TData, TVariables>,
  options?: QueryHookOptions<TData, TVariables>
): QueryResult<TData, TVariables> {
  const { client } = React.useContext(getApolloContext());
  return apolloUseQuery(query, { client, ...options });
}

export function useLazyQuery<TData = any, TVariables = OperationVariables>(
  query: DocumentNode | TypedDocumentNode<TData, TVariables>,
  options?: LazyQueryHookOptions<TData, TVariables>
): QueryTuple<TData, TVariables> {
  const { client } = React.useContext(getApolloContext());
  return apolloUseLazyQuery(query, { client, ...options });
}

export function useMutation<
  TData = any,
  TVariables = OperationVariables,
  TContext = DefaultContext,
  TCache extends ApolloCache<any> = ApolloCache<any>
>(
  mutation: DocumentNode | TypedDocumentNode<TData, TVariables>,
  options?: MutationHookOptions<TData, TVariables, TContext>
): MutationTuple<TData, TVariables, TContext, TCache> {
  const { client } = React.useContext(getApolloContext());
  return apolloUseMuation(mutation, { client, ...options });
}

export function useApolloClient(
  override?: ApolloClient<object>
): ApolloClient<object> {
  const context = React.useContext(getApolloContext());
  const client = override || context.client;
  invariant(
    !!client,
    'Could not find "client" in the context or passed in as an option. ' +
      'Wrap the root component in a subgraph <ApolloProvider>, or pass an ApolloClient' +
      'ApolloClient instance in via options.'
  );

  return client;
}
