import * as React from 'react';
import TimelineItem from '@mui/lab/TimelineItem';
import TimelineConnector from '@mui/lab/TimelineConnector';
import TimelineContent from '@mui/lab/TimelineContent';
import TimelineOppositeContent from '@mui/lab/TimelineOppositeContent';
import * as SC from './styles';
import { OutlineDot } from './OutlineDot';
import { ExpandedIcon } from './ExpandedIcon';
import { CollapsedIcon } from './CollapsedIcon';

export function CollapsibleMilestones({
  summary,
  children,
  expanded,
  onChange,
  hasItems = false,
}: {
  summary: string;
  expanded: boolean;
  onChange: (event: React.SyntheticEvent, expanded: boolean) => void;
  children: React.ReactNode;
  hasItems: boolean;
}) {
  return (
    <SC.CollapsedTimelineAccordion expanded={expanded} onChange={onChange}>
      <SC.CollapsedTimelineAccordionSummary>
        <TimelineItem>
          <TimelineOppositeContent
            style={{
              maxWidth: '1px',
              paddingLeft: '0px',
              paddingRight: '0px',
            }}
          />
          <SC.TimelineSeparator sx={{ transform: 'translateX(-5px)' }}>
            {hasItems ? (
              <OutlineDot size="28px">
                {expanded ? (
                  <ExpandedIcon size={8} />
                ) : (
                  <CollapsedIcon size={12} />
                )}
              </OutlineDot>
            ) : (
              <OutlineDot size="28px" />
            )}
            <TimelineConnector
              sx={{
                width: '4px',
                backgroundColor: 'black',
              }}
            />
          </SC.TimelineSeparator>
          <TimelineContent minWidth="200px" sx={{ py: 0, pr: 0, pl: '30px' }}>
            {summary}
          </TimelineContent>
        </TimelineItem>
      </SC.CollapsedTimelineAccordionSummary>
      <SC.CollapsedTimelineAccordionDetails>
        {children}
      </SC.CollapsedTimelineAccordionDetails>
    </SC.CollapsedTimelineAccordion>
  );
}
