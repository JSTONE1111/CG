import React from 'react';
import Box from '@mui/material/Box';
import { env } from '../env';
export const Footer: React.VFC = () => {
  return (
    <footer>
      {Object.entries(env).map((key, value) => (
        <Box key={`${key}`}>{`${key}: ${value}`}</Box>
      ))}
    </footer>
  );
};
