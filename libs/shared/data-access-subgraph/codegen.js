module.exports = {
  schema: [process.env.NX_SUBGRAPH_URL],
  overwrite: true,
  generates: {
    'libs/shared/data-access-subgraph/src/lib/generated/fragmentTypes.json': {
      config: {
        apolloClientVersion: 3,
      },
      plugins: ['fragment-matcher'],
    },
  },
};
