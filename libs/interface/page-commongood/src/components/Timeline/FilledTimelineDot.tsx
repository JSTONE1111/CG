import * as React from 'react';
import TimelineDot from '@mui/lab/TimelineDot';
import { ReactNode } from 'react';

type FilledTimelineDotProps = {
  color?: string;
  children?: ReactNode;
};
export const FilledTimelineDot = ({
  color,
  children,
}: FilledTimelineDotProps) => {
  return (
    <TimelineDot
      sx={{
        margin: 0,
        backgroundColor: color,
        border: 0,
        padding: '4px',
        width: '16px',
        height: '16px',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      {children}
    </TimelineDot>
  );
};
