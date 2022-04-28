import React, { useCallback } from 'react';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import { useTheme } from '@mui/material/styles';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import SwipeableViews from 'react-swipeable-views';
import { ProjectDetailsTab } from './ProjectDetailsTab';
import { TabPanel } from './TabPanel';
import { UpdatesTab } from './UpdatesTab';

const a11yProps = (index: number) => {
  return {
    id: `full-width-tab-${index}`,
    'aria-controls': `full-width-tabpanel-${index}`,
  };
};

export const TabsComponent = () => {
  const theme = useTheme();
  const [tabIndex, setTabIndex] = React.useState(0);

  const handleChange = useCallback(
    (_: React.SyntheticEvent, newValue: number) => {
      setTabIndex(newValue);
    },
    []
  );

  const handleChangeIndex = useCallback((index: number) => {
    setTabIndex(index);
  }, []);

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
          value={tabIndex}
          onChange={handleChange}
          indicatorColor="secondary"
          textColor="inherit"
          variant="standard"
          aria-label="full width tabs example"
          centered={true}
        >
          <Tab label="Project Details" {...a11yProps(0)} />
          <Tab label="Updates" {...a11yProps(2)} />
        </Tabs>
      </AppBar>
      <SwipeableViews
        axis={theme.direction === 'rtl' ? 'x-reverse' : 'x'}
        index={tabIndex}
        onChangeIndex={handleChangeIndex}
      >
        <TabPanel value={tabIndex} index={0} dir={theme.direction}>
          <ProjectDetailsTab />
        </TabPanel>
        <TabPanel value={tabIndex} index={1} dir={theme.direction}>
          <UpdatesTab />
        </TabPanel>
      </SwipeableViews>
    </Box>
  );
};
