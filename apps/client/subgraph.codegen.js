module.exports = {
  schema: [process.env.NX_SUBGRAPH_URL],
  documents: ['apps/client/src/**/*.subgraph.graphql'],
  overwrite: true,
  generates: {
    'apps/client/src/api/subgraph/generated/index.tsx': {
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
