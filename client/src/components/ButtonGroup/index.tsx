import Button from "@mui/material/Button";
import ButtonGroup from "@mui/material/ButtonGroup";
import * as SC from "./style";

const buttons = [
	<Button key="one">One</Button>,
	<Button key="two">Two</Button>,
	<Button key="three">Three</Button>,
	<Button key="for">fohr</Button>,
	<Button key="fave">fahive</Button>,
];

export default function GroupSizesColors() {
	return (
		<SC.ButtonGroupWrapper>
			<SC.ButtonGroup
			size="large"
			aria-label="large button group"
			style={{
				display: "grid",
				gridTemplateColumns: "repeat(5, 1fr)",
				minHeight: "6rem",
				padding: "2rem"
			}}>
			{buttons}
			</SC.ButtonGroup>
		</SC.ButtonGroupWrapper>
	);
}
