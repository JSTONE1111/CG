import { extendTheme, theme as baseTheme } from '@chakra-ui/react';
import { css } from 'styled-components';
import { withCappedText } from '@gvrs/chakra-capsize/theme';
import appleSystemMetrics from '@capsizecss/metrics/appleSystem';

export const themeExtensions = {
  components: {
    Container: {
      variants: {
        primary: {
          maxWidth: '90em',
          px: { base: '6', sm: '10', lg: '20' },
        },
      },
    },
    Text: {
      baseStyle: {
        fontFamily: 'body',
      },
    },
  },
  fonts: {
    body: '-apple-system, BlinkMacSystemFont, avenir next, avenir, segoe ui, helvetica neue, helvetica, Cantarell, Ubuntu, roboto, noto, arial, sans-serif',
    serif:
      'Iowan Old Style, Apple Garamond, Baskerville, Times New Roman, Droid Serif, Times, Source Serif Pro, serif, Apple Color Emoji, Segoe UI Emoji, Segoe UI Symbol',
    mono: 'Menlo, Consolas, Monaco, Liberation Mono, Lucida Console, monospace',
  },
  colors: {
    teal: {
      '50': '#EAFBF7',
      '100': '#C3F4E8',
      '200': '#9CECD9',
      '300': '#76E5CB',
      '400': '#4FDEBC',
      '500': '#4FDEBC',
      '600': '#20AC8B',
      '700': '#188168',
      '800': '#105645',
      '900': '#082B23',
    },
    orange: {
      '50': '#FEF3E7',
      '100': '#FCDEBA',
      '200': '#FAC98E',
      '300': '#F8B462',
      '400': '#F79F36',
      '500': '#F0870A',
      '600': '#C46E08',
      '700': '#935306',
      '800': '#623704',
      '900': '#311C02',
    },
    red: {
      '50': '#FEE7E6',
      '100': '#FEBBB9',
      '200': '#FD908C',
      '300': '#FC645F',
      '400': '#FB3932',
      '500': '#FA120A',
      '600': '#C80B04',
      '700': '#960803',
      '800': '#640502',
      '900': '#320301',
    },
    purple: {
      '50': '#F2E5FF',
      '100': '#DBB8FF',
      '200': '#C48AFF',
      '300': '#AD5CFF',
      '400': '#962EFF',
      '500': '#7300E6',
      '600': '#6600CC',
      '700': '#4C0099',
      '800': '#330066',
      '900': '#190033',
    },
    cyan: {
      '50': '#E9F7FB',
      '100': '#C2EAF4',
      '200': '#9CDCED',
      '300': '#75CEE6',
      '400': '#2093B2',
      '500': '#177f9b',
      '600': '#157893',
      '700': '#176B82',
      '800': '#104756',
      '900': '#08242B',
    },
    whiteButton: {
      '500': '#FFFFFF',
      '600': '#F5F5F5',
    },
    blackButton: {
      '500': '#000000',
      '600': '#0A0A0A',
    },
    gray: {
      '500': '#979797',
    },
  },
};

export const themeV2 = extendTheme(
  themeExtensions,
  withCappedText({
    fontMetrics: {
      '-apple-system': appleSystemMetrics,
    },
  })
);

export const theme = extendTheme({
  fonts: {
    heading: `'AvenirNextLTPro', sans-serif`,
    body: `'AvenirNextLTPro', sans-serif`,
  },
  colors: {
    primary: '#00BACF',
    blue: {
      ...baseTheme.colors.blue,
      dark: '#001A2F',
    },
    red: {
      alert: '#eb5757',
    },
  },
  components: {
    Container: {
      variants: {
        primary: {
          maxWidth: '90em',
          px: { base: '6', sm: '10', lg: '20' },
        },
      },
    },
    Drawer: {
      sizes: {
        ...baseTheme.components.Drawer.sizes,
        '2xs': { dialog: { maxW: '18em' } },
      },
    },
  },
});

export const AvenirNextLTProMediumMidnight16px = css`
  color: var(--midnight);
  font-family: var(--font-family-avenir_next_lt_pro-medium);
  font-size: var(--font-size-m);
  font-weight: 500;
  font-style: normal;
`;

export const AvenirNextLTProRegularNormalMidnight = css`
  color: var(--midnight);
  font-family: var(--font-family-avenir_next_lt_pro-regular);
  font-size: var(--font-size-m);
  font-weight: 400;
  font-style: normal;
`;

export const AvenirNextLTProRegularNormalRegalBl = css`
  color: var(--regal-blue);
  font-family: var(--font-family-avenir_next_lt_pro-regular);
  font-size: var(--font-size-xs);
  font-weight: 400;
  font-style: normal;
`;

export const AvenirNextLTProRegularNormalMidnight1 = css`
  color: var(--midnight);
  font-family: var(--font-family-avenir_next_lt_pro-regular);
  font-size: var(--font-size-l);
  font-weight: 400;
  font-style: normal;
`;

export const AvenirNextLTProRegularNormalMineSha = css`
  color: var(--mine-shaft);
  font-family: var(--font-family-avenir_next_lt_pro-regular);
  font-size: var(--font-size-m);
  font-weight: 400;
  font-style: normal;
`;

export const AvenirNextLTProMediumWhite16px = css`
  color: var(--white);
  font-family: var(--font-family-avenir_next_lt_pro-medium);
  font-size: var(--font-size-m);
  font-weight: 500;
  font-style: normal;
`;

export const AvenirNextLTProRegularNormalWhite16 = css`
  color: var(--white);
  font-family: var(--font-family-avenir_next_lt_pro-regular);
  font-size: var(--font-size-m);
  font-weight: 400;
  font-style: normal;
`;

export const AvenirNextLTProRegularNormalWhite22 = css`
  font-family: var(--font-family-avenir_next_lt_pro-regular);
  font-size: var(--font-size-l);
  font-weight: 400;
  font-style: normal;
`;

export const AvenirNextLTProRegularNormalMidnight2 = css`
  color: var(--midnight-2);
  font-family: var(--font-family-avenir_next_lt_pro-regular);
  font-size: var(--font-size-xs);
  font-weight: 400;
  font-style: normal;
`;

export const AvenirNextLTProRegularNormalB = css`
  color: var(--blueberry);
  font-family: var(--font-family-avenir_next_lt_pro-regular);
  font-size: var(--font-size-m);
  font-weight: 400;
  font-style: normal;
`;

export const Border1pxMercury = css`
  border: 1px solid var(--mercury);
`;

export * from './mui.theme';
