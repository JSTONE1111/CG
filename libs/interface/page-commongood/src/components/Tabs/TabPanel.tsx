import React from 'react';

export const TabPanel: React.FC<{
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
      {value === index && children}
    </div>
  );
};
