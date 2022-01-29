import React from "react";
import { ApolloProvider, ApolloClient } from "@apollo/client";

interface WithCGSubgraph {}

export const subgraphProviderHoc =
  (client: ApolloClient<any>) =>
  <T extends WithCGSubgraph = WithCGSubgraph>(
    WrappedComponent: React.ComponentType<T>
  ) => {
    const displayName =
      WrappedComponent.displayName || WrappedComponent.name || "Component";

    const ComponentWithProvider = (props: Omit<T, keyof WithCGSubgraph>) => {
      return (
        <ApolloProvider client={client}>
          <WrappedComponent {...(props as T)} />
        </ApolloProvider>
      );
    };
    ComponentWithProvider.displayName = `withCGSubgraph(${displayName})`;

    return ComponentWithProvider;
  };
