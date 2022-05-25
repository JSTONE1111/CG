import {
  CommonGoodAppEnv,
  CommonGoodAppEnvSchema,
  defaultPledgeToken,
  pledgeTokens,
} from '@commongood/shared/schema';
import { Chain } from '@commongood/shared/stores';
declare global {
  interface Window {
    env: CommonGoodAppEnv;
  }
}

export const env = CommonGoodAppEnvSchema.parse({
  ...process.env,
  ...window.env,
  chain: new Chain(process.env.REACT_APP_API_URL_CHAIN_ID),
  defaultPledgeToken,
  pledgeTokens,
  defaultSuggestedAmount: ['5', '10', '11', '21', '25', '58'],
  ...(process.env.REACT_APP_CONTEXT && {
    REACT_APP_API_URL: `https://deploy-preview-${process.env.REACT_APP_REVIEW_ID}--${process.env.REACT_APP_API_PREVIEW_SITE}.netlify.app/.netlify/functions/api/`,
  }),
});

if (process.env.REACT_APP_CONTEXT === 'deploy-preview') {
  console.log({
    reviewId: process.env.REACT_APP_REVIEW_ID,
    previewSite: process.env.REACT_APP_API_PREVIEW_SITE,
  });
}
console.log('Env', env);
