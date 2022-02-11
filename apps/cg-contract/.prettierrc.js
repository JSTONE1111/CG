module.exports = {
  ...require('../../.prettierrc.json'),
  overrides: [
    {
      files: '*.sol',
      options: {
        singleQuote: false,
      },
    },
  ],
}
