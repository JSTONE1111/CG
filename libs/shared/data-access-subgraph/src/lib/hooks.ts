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
  QueryHookOptions,
  QueryResult,
  LazyQueryHookOptions,
  QueryTuple,
} from '@apollo/client';
import { SubgraphDataContext } from './context';

export type {
  SubscriptionHookOptions,
  QueryHookOptions,
  LazyQueryHookOptions,
} from '@apollo/client';

export function useSubscription<TData = any, TVariables = OperationVariables>(
  subscription: DocumentNode | TypedDocumentNode<TData, TVariables>,
  options?: SubscriptionHookOptions<TData, TVariables>
): SubscriptionResult<TData, any> {
  const client = React.useContext(SubgraphDataContext);
  return apolloUseSubscription(subscription, { client, ...options });
}

export function useQuery<TData = any, TVariables = OperationVariables>(
  query: DocumentNode | TypedDocumentNode<TData, TVariables>,
  options?: QueryHookOptions<TData, TVariables>
): QueryResult<TData, TVariables> {
  const client = React.useContext(SubgraphDataContext);
  return apolloUseQuery(query, { client, ...options });
}

export function useLazyQuery<TData = any, TVariables = OperationVariables>(
  query: DocumentNode | TypedDocumentNode<TData, TVariables>,
  options?: LazyQueryHookOptions<TData, TVariables>
): QueryTuple<TData, TVariables> {
  const client = React.useContext(SubgraphDataContext);
  return apolloUseLazyQuery(query, { client, ...options });
}
