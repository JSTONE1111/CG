import { extendTheme, theme as baseTheme } from '@chakra-ui/react';
import { css } from 'styled-components';

export const themeExtensions = {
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
};

export const theme = extendTheme(themeExtensions);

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
