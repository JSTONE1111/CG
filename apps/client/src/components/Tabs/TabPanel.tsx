import React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

export const TabPanel: React.VFC<{
  children?: React.ReactNode;
  dir?: string;
  index: number;
  value: number;
}> = (props) => {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`full-width-tabpanel-${index}`}
      aria-labelledby={`full-width-tab-${index}`}
      style={{
        textAlign: 'center',
        backgroundColor: 'rgba(249, 250, 250, 0.9)',
      }}
      {...other}
    >
      {value === index && (
        <Box sx={{ p: 3 }}>
          <Typography component={'div'}>{children}</Typography>
        </Box>
      )}
    </div>
  );
};
