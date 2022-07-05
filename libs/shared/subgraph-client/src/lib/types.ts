import { Sdk } from '../../.graphclient';

export type SubgraphQueries = {
  [Key in keyof Sdk]?: NonNullable<Awaited<ReturnType<Sdk[Key]>>>;
};

// export type SubgraphQueryDataTransformer<K extends keyof Sdk> = (
//   data: NonNullable<Awaited<ReturnType<Sdk[K]>>>
// ) => infer G;

// export type SubgraphQueriesTransformer = {
//   [Key in keyof Sdk]: SubgraphQueryDataTransformer<Key>;
// };

// export type SubgraphQueriesTransformerResults<
//   T extends SubgraphQueriesTransformer
// > = {
//   [Key in keyof Sdk]: ReturnType<T[Key]>;
// };

export type SubgraphQueriesTransformer = {
  [Key in keyof Sdk]: (
    data: NonNullable<Awaited<ReturnType<Sdk[Key]>>>
  ) => unknown;
};
