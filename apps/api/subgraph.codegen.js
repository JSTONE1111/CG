module.exports = {
	schema: [process.env.NX_SUBGRAPH_URL],
	documents: ["apps/api/src/**/*.subgraph.graphql"],
	overwrite: true,
	generates: {
		"apps/api/src/generated/subgraph.ts": {
			plugins: [
				"typescript",
				"typescript-operations",
				"typescript-react-apollo",
			],
			config: {
				withHooks: false,
				withHOC: false,
				withComponent: false,
				reactApolloVersion: 3,
				apolloReactCommonImportFrom:
					"@commongood/shared/data-access-subgraph/apollo",
			},
		},
	},
};
