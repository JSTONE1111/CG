import cx from 'clsx';
import * as React from 'react';
import { Box } from '@mui/material';
import TimelineItem from '@mui/lab/TimelineItem';
import TimelineConnector from '@mui/lab/TimelineConnector';
import TimelineContent from '@mui/lab/TimelineContent';
import TimelineOppositeContent from '@mui/lab/TimelineOppositeContent';
import moment from 'moment';
import * as SC from './styles';
import { colorByStatus } from '../../utils';
import { formatEthers } from '@commongood/shared/utils';
import { ObservableMilestone } from '@commongood/shared/models';
import { FilledTimelineDot } from './FilledTimelineDot';
import { OutlineDot } from './OutlineDot';
import { CompleteIcon } from './CompleteIcon';
import { FailedIcon } from './FailedIcon';
import { ExpandedIcon } from './ExpandedIcon';

export function MilestoneTimelineItem({
  milestone,
  onAccordionChange,
  isExpanded,
}: {
  milestone: ObservableMilestone;
  isExpanded?: boolean;
  onAccordionChange?: (event: React.SyntheticEvent, expanded: boolean) => void;
}) {
  const isFirstMilestone = milestone.index === 0;
  const renderDot = () => {
    const baseProps = {
      color: colorByStatus[milestone.status],
      children: isExpanded ? <ExpandedIcon /> : null,
    };
    if (milestone.isPassed) {
      return (
        <FilledTimelineDot {...baseProps}>
          <CompleteIcon size={isExpanded ? 14 : 8} />
        </FilledTimelineDot>
      );
    } else if (milestone.failed) {
      return (
        <OutlineDot {...baseProps}>
          <FailedIcon size={isExpanded ? 12 : 4} />
        </OutlineDot>
      );
    }
    return <OutlineDot {...baseProps} color={baseProps.color || 'black'} />;
  };

  const renderTitle = () => {
    return (
      <SC.MilestoneTitle status={milestone.status} expanded={isExpanded}>
        {milestone.title}
      </SC.MilestoneTitle>
    );
  };

  return (
    <TimelineItem>
      <TimelineOppositeContent
        style={{
          maxWidth: '1px',
          paddingLeft: '0px',
          paddingRight: '0px',
        }}
      />
      <SC.TimelineSeparator className={cx({ expanded: isExpanded })}>
        {renderDot()}
        {!isFirstMilestone || isExpanded ? (
          <TimelineConnector
            sx={{
              width: '4px',
              backgroundColor: 'black',
            }}
          />
        ) : null}
      </SC.TimelineSeparator>
      <TimelineContent sx={{ py: 0, pl: isExpanded ? '24px' : '40px', pr: 0 }}>
        <SC.Accordion expanded={isExpanded} onChange={onAccordionChange}>
          <SC.AccordionSummary>{renderTitle()}</SC.AccordionSummary>
          <SC.AccordionDetails>
            <SC.MilestoneDetailsBox>
              <Box display="flex" width="100%" justifyContent="space-between">
                {milestone.index !== 0 ? (
                  <SC.InfoStat
                    label="Starting Date"
                    value={moment(milestone.startDate).format('MMM DD, YYYY')}
                  />
                ) : null}
                <SC.InfoStat
                  label="Ending Date"
                  value={moment(milestone.dueDate).format('MMM DD, YYYY')}
                />
                <SC.InfoStat
                  label="Fund release"
                  value={formatEthers(milestone.fundReleaseAmount)}
                />
              </Box>
            </SC.MilestoneDetailsBox>
          </SC.AccordionDetails>
        </SC.Accordion>
      </TimelineContent>
    </TimelineItem>
  );
}
