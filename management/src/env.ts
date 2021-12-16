declare global {
    interface Window {
      env: any
    }
  }
  
  // change with your own variables
  type EnvType = {
    REACT_APP_API_URL: string,
    REACT_APP_COMMON_GOOD_FACTORY_ADDRESS: string,
    REACT_APP_SAFE_SERVICE_URL: string,
    REACT_APP_SAFE_MASTER_COPY: string,
    REACT_APP_SAFE_MULTI_SEND: string,
    REACT_APP_SAFE_PROXY: string,
    REACT_APP_COMMON_GOOD_PLEDGE_TOKEN_ADDRESS: string
  }

  export const env: EnvType = { ...process.env, ...window.env }