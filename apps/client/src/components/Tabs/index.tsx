import React from 'react';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import { useTheme } from '@mui/material/styles';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import Typography from '@mui/material/Typography';
import { CommonGoodContext } from '../../context/CommonGoodContext';
import { useContext } from 'react';
import SwipeableViews from 'react-swipeable-views';
import styled from 'styled-components';
import { JudgementBoardPanel } from './JudgementBoard';
import { JudgementProvider } from './JudgementBoard/JudgementContext';
import * as SC from './style';

export const ProjeDetailsPanelWrapper = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  grid-gap: 3em;
  padding-left: 12em;
  padding-right: 20em;
`;

const ProjectDetailsPanel = () => {
  const commonGood = useContext(CommonGoodContext);
  const { initialiser, metadata } = commonGood.data;
  const desc = metadata?.description;
  const objectives = metadata?.objectives;
  const projectChannel = metadata?.projectChannel;
  const initiatorInfo = metadata?.initiatorInfo;
  const address = commonGood.address;

  return (
    <SC.TabPanelWrapper>
      <SC.TabSection>
        <SC.TabSectionTitle>General Description</SC.TabSectionTitle>
        <SC.TabSectionContent>{desc}</SC.TabSectionContent>
      </SC.TabSection>
      <SC.TabSection>
        <SC.TabSectionTitle>Initiator</SC.TabSectionTitle>
        <SC.TabSectionContent>
          {initialiser}
          {initiatorInfo ? (
            <p style={{ marginTop: 16 }}>{initiatorInfo}</p>
          ) : null}
        </SC.TabSectionContent>
      </SC.TabSection>
      <SC.TabSection>
        <SC.TabSectionTitle>Project Contract</SC.TabSectionTitle>
        <SC.TabSectionContent>{address}</SC.TabSectionContent>
      </SC.TabSection>
      <SC.TabSection>
        <SC.TabSectionTitle>Project Channel</SC.TabSectionTitle>
        <SC.TabSectionContent>
          {projectChannel ? (
            <SC.Link href={projectChannel} rel="nofollow noopener">
              {projectChannel}
            </SC.Link>
          ) : null}
        </SC.TabSectionContent>
      </SC.TabSection>
      <SC.TabSection>
        <SC.TabSectionTitle>Objectives</SC.TabSectionTitle>
        <SC.TabSectionContent>{objectives}</SC.TabSectionContent>
      </SC.TabSection>
    </SC.TabPanelWrapper>
  );
};
interface TabPanelProps {
  children?: React.ReactNode;
  dir?: string;
  index: number;
  value: number;
}

const TabPanel = (props: TabPanelProps) => {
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

const a11yProps = (index: number) => {
  return {
    id: `full-width-tab-${index}`,
    'aria-controls': `full-width-tabpanel-${index}`,
  };
};

const TabsComponent = () => {
  const theme = useTheme();
  const [value, setValue] = React.useState(0);

  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };

  const handleChangeIndex = (index: number) => {
    setValue(index);
  };

  return (
    <Box sx={{ bgcolor: 'background.paper' }}>
      <AppBar
        position="static"
        style={{
          backgroundColor: 'white',
          color: '#001a2f',
          boxShadow: 'none',
        }}
      >
        <Tabs
          value={value}
          onChange={handleChange}
          indicatorColor="secondary"
          textColor="inherit"
          variant="standard"
          aria-label="full width tabs example"
          centered={true}
        >
          <Tab label="Project Details" {...a11yProps(0)} />
          <Tab label="Judgement Board" {...a11yProps(1)} />
          <Tab label="Updates" {...a11yProps(2)} />
        </Tabs>
      </AppBar>
      <SwipeableViews
        axis={theme.direction === 'rtl' ? 'x-reverse' : 'x'}
        index={value}
        onChangeIndex={handleChangeIndex}
      >
        <TabPanel value={value} index={0} dir={theme.direction}>
          <ProjectDetailsPanel />
        </TabPanel>
        <TabPanel value={value} index={1} dir={theme.direction}>
          <JudgementProvider>
            <JudgementBoardPanel />
          </JudgementProvider>
        </TabPanel>
        <TabPanel value={value} index={2} dir={theme.direction}>
          Item Three
        </TabPanel>
      </SwipeableViews>
    </Box>
  );
};

export default TabsComponent;
