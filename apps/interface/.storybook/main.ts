/* eslint-disable @typescript-eslint/ban-types */
import rootMain from '../../../.storybook/main';
import TsconfigPathsPlugin from 'tsconfig-paths-webpack-plugin';
import path from 'path';
import * as webpack from 'webpack';
import fs from 'fs';
import * as dotenv from 'dotenv';
import { expand as dotenvExpand } from 'dotenv-expand';

const main = {
  ...rootMain,

  // apply any global core configs here
  // core: { ...rootMain['core'], builder: 'webpack5' },
  core: { builder: 'webpack5' },

  stories: [
    ...rootMain.stories,
    '../src/**/*.stories.@(js|jsx|ts|tsx)',
    '../../../libs/interface/**/*.stories.@(js|jsx|ts|tsx)',
  ],

  addons: [
    ...rootMain.addons,
    'storybook-addon-swc',
    '@chakra-ui/storybook-addon',
    'storybook-addon-next-router',
  ],

  env: () => {
    const envPaths = [
      path.resolve('./.env'),
      path.resolve('./.env.test'),
      path.resolve(__dirname, '../.env'),
      path.resolve(__dirname, '../.env.test'),
    ];
    const env: Record<string, unknown> = process.env;
    for (const envPath of envPaths) {
      if (fs.existsSync(envPath)) {
        const envFileContent = fs.readFileSync(envPath, 'utf8');
        const parsedEnv = dotenv.parse(envFileContent);
        for (const key in parsedEnv) {
          env[key] = parsedEnv[key];
        }
        const expandedParsedEnv = dotenvExpand(parsedEnv);
        for (const key in expandedParsedEnv.parsed) {
          env[key] = expandedParsedEnv.parsed[key];
        }
      }
    }
    return env;
  },

  features: {
    emotionAlias: false,
  },

  reactOptions: {
    fastRefresh: true,
    // strictMode: true,
  },

  webpackFinal: async (config: webpack.Configuration) => {
    // apply any global webpack configs that might have been specified in .storybook/main.js
    // if (rootMain.webpackFinal) {
    //   config = await rootMain.webpackFinal(config, { configType });
    // }

    // Casting as any due to https://github.com/dividab/tsconfig-paths-webpack-plugin/issues/61
    const tsPaths = new TsconfigPathsPlugin({
      configFile: path.resolve(__dirname, './tsconfig.json'),
    }) as any;

    if (config.resolve) {
      config.resolve.plugins
        ? config.resolve.plugins.push(tsPaths)
        : (config.resolve.plugins = [tsPaths]);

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

export default main;
