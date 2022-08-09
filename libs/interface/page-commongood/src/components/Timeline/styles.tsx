import { Box, BoxProps } from '@mui/material';
import { styled as muiStyled } from '@mui/material/styles';
import MuiTimelineSeparator from '@mui/lab/TimelineSeparator';
import Typography from '@mui/material/Typography';
import MuiAccordion, { AccordionProps } from '@mui/material/Accordion';
import MuiAccordionSummary, {
  AccordionSummaryProps,
} from '@mui/material/AccordionSummary';
import MuiAccordionDetails from '@mui/material/AccordionDetails';
import { ReactNode } from 'react';
import { colorByStatus } from '../../utils';
import { MilestoneStatus } from '@commongood/shared/subgraph-client';

type MilestoneTitleProps = {
  children: ReactNode;
  status?: MilestoneStatus;
  expanded?: boolean;
};

export const MilestoneTitle = ({
  children,
  status,
  expanded,
}: MilestoneTitleProps) => {
  const stylesByStatus: Record<MilestoneStatus, object | null> = {
    SUCCEEDED: {
      color: expanded ? colorByStatus.SUCCEEDED : '#00000033',
    },
    ACTIVE: {
      fontWeight: 700,
    },
    FAILED: null,
    UPCOMING: null,
  };
  const styles = {
    ...(expanded
      ? {
          fontSize: '28px',
          fontWeight: 700,
          lineHeight: 1.22,
        }
      : {
          fontSize: '18px',
          fontWeight: 400,
          lineHeight: 1.16,
        }),
    ...(status && stylesByStatus[status]),
  };
  let statusToShow: string | undefined = status;
  if (status === 'ACTIVE') {
    statusToShow = 'NOW';
  }
  return (
    <Box display="flex" alignItems="flex-end" mt="-2px">
      <Typography component="span" sx={styles}>
        {children}
      </Typography>
      {status && statusToShow && statusToShow !== 'SUCCEEDED' && (
        <Typography
          component="span"
          ml={4}
          sx={{
            fontSize: 16,
            lineHeight: expanded ? 1.5 : 1.3,
            color: colorByStatus[status],
          }}
          textTransform="capitalize"
        >
          {`/ ${statusToShow.toLowerCase()}`}
        </Typography>
      )}
    </Box>
  );
};

export const MilestoneDetailsBox = muiStyled(Box)(() => ({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-start',
  padding: '32px 32px 64px',
  gap: '20px',
  maxWidth: '545px',
  background: '#FBFBFB',
  borderRadius: '16px',
  marginBottom: '24px',
}));

export const Accordion = muiStyled((props: AccordionProps) => (
  <MuiAccordion disableGutters elevation={0} square {...props} />
))(() => ({}));

export const AccordionSummary = muiStyled((props: AccordionSummaryProps) => (
  <MuiAccordionSummary {...props} />
))(() => ({
  paddingLeft: 0,
  alignItems: 'flex-start',
  '& .MuiAccordionSummary-content': {
    margin: 0,
  },
}));

export const AccordionDetails = muiStyled(MuiAccordionDetails)(() => ({}));

export const CollapsedTimelineAccordion = muiStyled((props: AccordionProps) => (
  <MuiAccordion disableGutters elevation={0} square {...props} />
))(() => ({
  ':before': {
    content: 'unset',
  },
}));

export const CollapsedTimelineAccordionSummary = muiStyled(
  (props: AccordionSummaryProps) => <MuiAccordionSummary {...props} />
)(() => ({
  paddingLeft: 0,
  alignItems: 'flex-start',
  '& .MuiAccordionSummary-content': {
    margin: 0,
  },
}));

export const CollapsedTimelineAccordionDetails = muiStyled(MuiAccordionDetails)(
  () => ({
    padding: 0,
  })
);

export const TimelineSeparator = muiStyled(MuiTimelineSeparator)(() => ({
  '&.expanded': {
    transform: 'translateX(-8px)',
  },
  '&.expanded .MuiTimelineDot-root': {
    width: '32px',
    height: '32px',
  },
}));

const InfoLabel = muiStyled(Typography)(() => ({
  fontWeight: '300',
  fontSize: '16px',
  lineHeight: '17px',
  color: 'currentColor',
}));

const InfoValue = muiStyled(Typography)(() => ({
  fontWeight: '700',
  color: 'currentColor',
}));

export const InfoStat = ({
  label,
  value,
  ...rest
}: {
  label: string;
  value: string;
} & BoxProps) => {
  return (
    <Box {...rest}>
      <InfoValue mt={1}>{value}</InfoValue>
      <InfoLabel>{label}</InfoLabel>
    </Box>
  );
};

const StyledStartTimelineArrowSvg = muiStyled('svg')(() => ({
  transform: 'translateY(8px)',
}));

export const StartTimelineArrow = () => (
  <StyledStartTimelineArrowSvg
    width="16"
    viewBox="0 0 22 13"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M10.2232 0.863109C10.0167 1.05176 1.31951 9.68634 1.31951 9.68634C1.1135 9.87455 1 10.1258 1 10.3937C1 10.6616 1.1135 10.9128 1.31951 11.101L1.97479 11.7003C2.40178 12.0902 3.09576 12.0902 3.52209 11.7003L10.9959 4.86709L18.4779 11.7079C18.6839 11.8961 18.9586 12 19.2514 12C19.5446 12 19.8192 11.8961 20.0254 11.7079L20.6805 11.1086C20.8865 10.9203 21 10.6692 21 10.4013C21 10.1334 20.8865 9.88213 20.6805 9.69392C20.6805 9.69392 11.9825 1.05176 11.7758 0.863109C11.5692 0.674454 11.2933 0.570835 10.9999 0.57143C10.7055 0.570835 10.4297 0.674454 10.2232 0.863109Z"
      fill="black"
      stroke="black"
    />
  </StyledStartTimelineArrowSvg>
);

export const TotalPledgeValue = muiStyled(Typography)(() => ({
  fontWeight: '700',
  fontSize: '64px',
  lineHeight: '75px',
  textAlign: 'right',
  color: '#000',
}));

export const PledgersValue = muiStyled(Typography)(() => ({
  marginTop: '8px',
  fontWeight: '700',
  fontSize: '36px',
  lineHeight: '42px',
  color: '#2093B2',
}));
