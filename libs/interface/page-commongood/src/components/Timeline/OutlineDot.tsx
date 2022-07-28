import * as React from 'react';
import TimelineDot from '@mui/lab/TimelineDot';
import { ReactNode } from 'react';

export const OutlineDot = ({
  color = 'black',
  children,
  size = '16px',
}: {
  color?: string;
  children?: ReactNode;
  size?: string | number;
}) => {
  return (
    <TimelineDot
      variant="outlined"
      sx={{
        width: size,
        height: size,
        padding: '2px',
        margin: 0,
        borderColor: color,
        color,
        borderWidth: '4px',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {children}
    </TimelineDot>
  );
};
