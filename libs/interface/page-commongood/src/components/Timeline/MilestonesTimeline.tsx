import * as React from 'react';
import { useState } from 'react';
import { Box, ThemeProvider, Typography } from '@mui/material';
import { muiTheme } from '@commongood/interface/theme';
import Timeline from '@mui/lab/Timeline';
import TimelineItem from '@mui/lab/TimelineItem';
import TimelineConnector from '@mui/lab/TimelineConnector';
import TimelineContent from '@mui/lab/TimelineContent';
import TimelineOppositeContent from '@mui/lab/TimelineOppositeContent';
import * as SC from './styles';
import { elementInViewport } from '../../utils';
import { useCommonGood } from '@commongood/interface/components';
import { MilestoneTimelineItem } from './MilestoneTimelineItem';
import { CollapsibleMilestones } from './CollapsibleMilestones';
import { formatEth, formatNumber } from '@commongood/shared/utils';
import moment from 'moment';
import { observer } from 'mobx-react-lite';

export const MilestonesTimeline = observer(() => {
  const cg = useCommonGood();
  const upcoming = cg.milestones.filter((m) => m.isUpcoming);
  const passed = cg.milestones.filter((m) => m.isPassed);
  const getMilestoneIndex = (milestone: typeof cg.milestones[0]) => {
    const index = cg.milestones.findIndex((m) => m.index === milestone.index);
    return index;
  };
  const activeMilestone = cg.milestones.find(
    (milestone) => milestone.isActive
  )!;

  const [isUpcomingExpanded, setUpcomingExpanded] = useState<boolean>(false);
  const [isPreviousExpanded, setPreviousExpanded] = useState<boolean>(false);
  const [expandedMilestones, setExpandedMilestones] = useState<number[]>(
    activeMilestone ? [getMilestoneIndex(activeMilestone)] : []
  );

  function onToggleUpcomingMilestones() {
    setUpcomingExpanded(!isUpcomingExpanded);
  }

  function onTogglePreviousMilestones() {
    setPreviousExpanded(!isPreviousExpanded);
  }

  function handleAccordionChange(index: number) {
    return (event: React.SyntheticEvent, isExpanded: boolean) => {
      let newExpandedMilestones: number[];
      if (!isExpanded) {
        newExpandedMilestones = expandedMilestones.filter((m) => m !== index);
      } else {
        newExpandedMilestones = [...expandedMilestones, index];
      }
      setExpandedMilestones(newExpandedMilestones);
      if (
        isExpanded &&
        event.currentTarget.parentElement?.scrollIntoView &&
        !elementInViewport(event.currentTarget.parentElement, 200)
      ) {
        event.currentTarget.parentElement.scrollIntoView({
          behavior: 'smooth',
          block: 'center',
        });
      }
    };
  }

  return (
    <ThemeProvider theme={muiTheme}>
      <>
        <Timeline
          position="right"
          sx={{
            marginLeft: '-12px',
            '& .MuiTimelineItem-root:before': {
              flex: 0,
              paddingRight: '12px',
            },
          }}
        >
          <TimelineItem>
            <TimelineOppositeContent
              style={{
                maxWidth: '1px',
                paddingLeft: '0px',
                paddingRight: '0px',
              }}
            />
            <SC.TimelineSeparator>
              <SC.StartTimelineArrow />
              <TimelineConnector
                sx={{
                  width: '4px',
                  backgroundColor: 'black',
                }}
              />
            </SC.TimelineSeparator>
            <TimelineContent sx={{ pr: 0, pl: '40px', pt: '10px', pb: '50px' }}>
              <Box display="flex">
                <Box>
                  <SC.TotalPledgeValue>
                    {
                      formatEth(cg.raisedAmount, {
                        precision: 18,
                        padEnd: true,
                        suffix: 'Ξ',
                      }).formattedETHAmount
                    }
                  </SC.TotalPledgeValue>
                  <Typography color="black">Total Pledge</Typography>
                </Box>
                <Box ml={6}>
                  <SC.PledgersValue>
                    {formatNumber(cg.pledgerCount)}
                  </SC.PledgersValue>
                  <Typography color="#2093B2">Pledgers</Typography>
                </Box>
              </Box>
            </TimelineContent>
          </TimelineItem>
          {upcoming.length > 0 && (
            <CollapsibleMilestones
              summary="Upcoming Milestones"
              expanded={isUpcomingExpanded}
              onChange={onToggleUpcomingMilestones}
              hasItems={upcoming.length > 0}
            >
              {upcoming.map((milestone) => (
                <MilestoneTimelineItem
                  key={milestone.index}
                  milestone={milestone}
                  onAccordionChange={handleAccordionChange(
                    getMilestoneIndex(milestone)
                  )}
                  isExpanded={expandedMilestones.includes(
                    getMilestoneIndex(milestone)
                  )}
                />
              ))}
            </CollapsibleMilestones>
          )}
          {activeMilestone && (
            <MilestoneTimelineItem
              milestone={activeMilestone}
              onAccordionChange={handleAccordionChange(
                getMilestoneIndex(activeMilestone)
              )}
              isExpanded={expandedMilestones.includes(
                getMilestoneIndex(activeMilestone)
              )}
            />
          )}
          {passed.length > 0 && (
            <CollapsibleMilestones
              summary="Previous Milestones"
              expanded={isPreviousExpanded}
              onChange={onTogglePreviousMilestones}
              hasItems={passed.length > 0}
            >
              {passed.map((milestone) => {
                return (
                  <MilestoneTimelineItem
                    key={milestone.index}
                    milestone={milestone}
                    onAccordionChange={handleAccordionChange(
                      getMilestoneIndex(milestone)
                    )}
                    isExpanded={expandedMilestones.includes(
                      getMilestoneIndex(milestone)
                    )}
                  />
                );
              })}
            </CollapsibleMilestones>
          )}
          <Typography
            sx={{
              textAlign: 'left',
              fontSize: '14px',
              lineHeight: '16px',
              color: '#979797',
            }}
          >
            {moment(cg.milestones[0].startDate).format('MMM DD, YYYY')}
          </Typography>
        </Timeline>
      </>
    </ThemeProvider>
  );
});
