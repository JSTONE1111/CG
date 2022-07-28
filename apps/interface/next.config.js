// eslint-disable-next-line @typescript-eslint/no-var-requires
const withNx = require('@nrwl/next/plugins/with-nx');
const webpack = require('webpack');

/**
 * @type {import('@nrwl/next/plugins/with-nx').WithNxOptions}
 **/
const nextConfig = {
  nx: {
    // Set this to true if you would like to to use SVGR
    // See: https://github.com/gregberge/svgr
    svgr: false,
  },
  images: {
    domains: ['gateway.pinata.cloud'],
  },
  // reactStrictMode: true,
  webpack: (config) => {
    if (config.resolve) {
      if (config.resolve.fallback) {
        config.resolve.fallback = {
          util: require.resolve(`util`),
          url: require.resolve(`url`),
          assert: require.resolve(`assert`),
          crypto: require.resolve(`crypto-browserify`),
          os: require.resolve(`os-browserify/browser`),
          https: require.resolve(`https-browserify`),
          http: require.resolve(`stream-http`),
          stream: require.resolve(`stream-browserify`),
          zlib: require.resolve('browserify-zlib'),
          tty: require.resolve('tty-browserify'),
          path: require.resolve('path-browserify'),
          fs: false,
        };
      }
    }

    config.plugins = config.plugins || [];
    config.plugins.push(
      new webpack.ProvidePlugin({
        process: 'process/browser',
        Buffer: ['buffer', 'Buffer'],
      })
    );

    return config;
  },
};

module.exports = withNx(nextConfig);
