module.exports = {
  schema: [process.env.NX_SUBGRAPH_URL],
  documents: ['apps/client/src/**/*.subgraph.graphql'],
  overwrite: true,
  generates: {
    'apps/client/src/generated/subgraph.tsx': {
      plugins: [
        'typescript',
        'typescript-operations',
        'typescript-react-apollo',
      ],
      config: {
        withHooks: true,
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
