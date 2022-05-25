module.exports = {
  schema: [process.env.NX_SUBGRAPH_URL],
  documents: ['libs/shared/subgraph-client/src/**/*.subgraph.graphql'],
  overwrite: true,
  generates: {
    'libs/shared/subgraph-client/src/lib/generated/index.ts': {
      plugins: [
        'typescript',
        'typescript-operations',
        'typescript-react-apollo',
      ],
      config: {
        withHooks: false,
        withHOC: false,
        withComponent: false,
        reactApolloVersion: 3,
        apolloReactCommonImportFrom:
          '@commongood/shared/data-access-subgraph/apollo',
        apolloReactHooksImportFrom:
          "@commongood/shared/data-access-subgraph/apollo",
      },
    },
  },
};
