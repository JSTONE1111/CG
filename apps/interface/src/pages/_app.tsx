import { AppProps } from 'next/app';
import { Fonts } from '../components/Fonts';
import {
  RootStoreProvider,
  DefaultSEO,
} from '@commongood/interface/components';
import { SubgraphQueries } from '@commongood/shared/subgraph-client';

import { appEnv } from '@commongood/interface/env';
import * as React from 'react';
import { ThemeProvider } from '@mui/material/styles';
import { CacheProvider, EmotionCache } from '@emotion/react';
import NextNProgress from 'nextjs-progressbar';
import { muiTheme } from '@commongood/interface/theme';
import { createEmotionCache } from '../createEmotionCache';

import '../global.css';
import { CssBaseline } from '@mui/material';
import { CSSReset } from '@chakra-ui/react';

// Client-side cache, shared for the whole session of the user in the browser.
const clientSideEmotionCache = createEmotionCache();

type CustomAppProps = AppProps<{ pageData: SubgraphQueries }> & {
  emotionCache: EmotionCache;
};
function CustomApp(props: CustomAppProps) {
  const { Component, pageProps, emotionCache = clientSideEmotionCache } = props;
  if ('statusCode' in pageProps) {
    return <p>Not Found</p>;
  }
  return (
    <CacheProvider value={emotionCache}>
      <RootStoreProvider env={appEnv} initialData={pageProps}>
        <ThemeProvider theme={muiTheme}>
          <DefaultSEO />
          <CssBaseline />
          <CSSReset />
          <NextNProgress color={muiTheme.palette.primary.main} />
          <Fonts />
          <Component {...pageProps} />
        </ThemeProvider>
      </RootStoreProvider>
    </CacheProvider>
  );
}

export default CustomApp;
