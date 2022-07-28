require('dotenv').config({ path: __dirname + '/.env', });

module.exports = {
  projects: {
    app: {
      schema: [process.env.NX_SUBGRAPH_URL],
      documents: ['apps/**/*.subgraph.graphql'],
    },
  },
};
