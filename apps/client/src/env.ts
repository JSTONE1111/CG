declare global {
  interface Window {
    env: any;
  }
}

type EnvType = {
  REACT_APP_API_URL: string;
  REACT_APP_SAFE_SERVICE_URL: string;
  REACT_APP_SAFE_MASTER_COPY: string;
  REACT_APP_SAFE_MULTI_SEND: string;
  REACT_APP_SAFE_PROXY: string;
  REACT_APP_COMMON_GOOD_PLEDGE_TOKEN_ADDRESS: string;
  REACT_APP_SUBGRAPH_URL: string;
  REACT_APP_API_URL_CHAIN_ID: string;
};

const env: EnvType = { ...process.env, ...window.env };
if (process.env.REACT_APP_CONTEXT === 'deploy-preview') {
  console.log({
    reviewId: process.env.REACT_APP_REVIEW_ID,
    previewSite: process.env.REACT_APP_API_PREVIEW_SITE,
  });
  env.REACT_APP_API_URL = `https://deploy-preview-${process.env.REACT_APP_REVIEW_ID}--${process.env.REACT_APP_API_PREVIEW_SITE}.netlify.app/.netlify/functions/api/`;
}

export { env };
