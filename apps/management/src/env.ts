import {
  defaultPledgeToken,
  CommonGoodAppEnvSchema,
  pledgeTokens,
} from '@commongood/shared/schema';
import { Chain } from '@commongood/shared/stores';

declare global {
  interface Window {
    env: any;
  }
}

export const env = CommonGoodAppEnvSchema.parse({
  ...process.env,
  ...window.env,
  chain: new Chain(process.env.REACT_APP_API_URL_CHAIN_ID),
  defaultPledgeToken,
  pledgeTokens,
  defaultSuggestedAmount: ['5', '10', '11', '21', '25', '58'],
});
