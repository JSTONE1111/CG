import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import { useTheme } from "@mui/material/styles";
import Tab from "@mui/material/Tab";
import Tabs from "@mui/material/Tabs";
import Typography from "@mui/material/Typography";
import * as React from "react";
import SwipeableViews from "react-swipeable-views";
import styled from "styled-components";
import { JudgementBoardPanel } from "./JudgementBoard";

export const ProjeDetailsPanelWrapper = styled.div`
	display: grid;
	grid-template-columns: 1fr 1fr;
	grid-gap: 3em;
	padding-left: 12em;
	padding-right: 20em;
`

const ProjectDetailsPanel = () => {
	return (
		<ProjeDetailsPanelWrapper>
			<div>General Description</div>
			<div>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Viverra sit elementum vulputate quam nec urna. Semper egestas pellentesque enim sit eros, risus viverra lorem integer. porttitor integer. Habitasse purus morbi cras sapien ullamcorper dolor et, ornare ipsum.</div>
			<div>Initiator</div>
			<div>0x0000000000000000000</div>
			<div>Project Contract</div>
			<div>0x0000000000000000000</div>
			<div>Project Channel</div>
			<div>discord.gg/aglkj120234</div>
			<div>Objectives</div>
			<div>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Viverra sit elementum vulputate quam nec urna. Semper egestas pellentesque enim sit eros, risus viverra lorem integer. Sit ipsum, at aenean massa arcu auctor consequat porttitor integer. Habitasse purus morbi cras sapien ullamcorper dolor et, ornare ipsum.
				Lorem ipsum dolor sit amet, consectetur adipiscing elit. Viverra sit elementum vulputate quam nec urna. Semper egestas pellentesque enim sit eros, risus viverra lorem integer. Sit ipsum, at aenean massa arcu auctor consequat porttitor integer. Habitasse purus morbi cras sapien ullamcorper dolor et, ornare ipsum.
			</div>
		</ProjeDetailsPanelWrapper>
	)
}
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
			style={{ textAlign: "center", backgroundColor: "rgba(249, 250, 250, 0.9)" }}
			{...other}>
			{value === index && (
				<Box sx={{ p: 3 }}>
					<Typography>{children}</Typography>
				</Box>
			)}
		</div>
	);
}

const a11yProps = (index: number) => {
	return {
		id: `full-width-tab-${index}`,
		"aria-controls": `full-width-tabpanel-${index}`,
	};
}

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
		<Box sx={{ bgcolor: "background.paper" }}>
			<AppBar position="static" style={{ backgroundColor: "white", color: "#001a2f", boxShadow: "none" }}>
				<Tabs
					value={value}
					onChange={handleChange}
					indicatorColor="secondary"
					textColor="inherit"
					variant="standard"
					aria-label="full width tabs example"
					centered={true}>
					<Tab label="Project Details" {...a11yProps(0)} />
					<Tab label="Judgement Board" {...a11yProps(1)} />
					<Tab label="Updates" {...a11yProps(2)} />
				</Tabs>
			</AppBar>
			<SwipeableViews
				axis={theme.direction === "rtl" ? "x-reverse" : "x"}
				index={value}
				onChangeIndex={handleChangeIndex}>
				<TabPanel value={value} index={0} dir={theme.direction}>
					<ProjectDetailsPanel />
				</TabPanel>
				<TabPanel value={value} index={1} dir={theme.direction}>
					<JudgementBoardPanel />
				</TabPanel>
				<TabPanel value={value} index={2} dir={theme.direction}>
					Item Three
				</TabPanel>
			</SwipeableViews>
		</Box>
	);
}

export default TabsComponent;