import React from 'react';
import Box from '@mui/material/Box';
import { env, EnvType } from '../env';
export const Footer: React.VFC = () => {
  return (
    <footer>
      {[
        'REACT_APP_API_URL',
        'REACT_APP_API_URL_CHAIN_ID',
        'REACT_APP_COMMON_GOOD_FACTORY_ADDRESS',
        'REACT_APP_SAFE_SERVICE_URL',
        'REACT_APP_SAFE_MASTER_COPY',
        'REACT_APP_SAFE_MULTI_SEND',
        'REACT_APP_SAFE_PROXY',
        'REACT_APP_COMMON_GOOD_PLEDGE_TOKEN_ADDRESS',
        'REACT_APP_SUBGRAPH_URL',
      ].map((key) => (
        <Box key={key}>{`${key}: ${env[key as keyof EnvType]}`}</Box>
      ))}
    </footer>
  );
};
