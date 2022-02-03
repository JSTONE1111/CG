module.exports = {
  schema: [
    {
      'https://api.thegraph.com/subgraphs/name/gershido/common-good-demo': {
        noPluck: true,
      },
    },
  ],
  documents: ['libs/shared/data-access-subgraph/src/lib/graphql/**/*.tsx', 'libs/shared/data-access-subgraph/src/lib/graphql/**/*.ts'],
  overwrite: true,
  generates: {
    'libs/shared/data-access-subgraph/src/lib/generated/generated.tsx': {
      plugins: [
        'typescript',
        'typescript-operations',
        'typescript-react-apollo',
      ],
      config: {
        skipTypename: false,
        withHooks: true,
        withHOC: false,
        apolloReactHooksImportFrom: '../hooks',
        withComponent: false,
        namingConvention: {
          enumValues: 'keep',
        },
        reactApolloVersion: 3,
      },
    },
    'libs/shared/data-access-subgraph/src/lib/generated/fragmentTypes.json': {
      config: {
        apolloClientVersion: 3,
      },
      plugins: ['fragment-matcher'],
    },
  },
};
