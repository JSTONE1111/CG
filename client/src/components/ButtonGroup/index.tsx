import Button from "@mui/material/Button";
import { useContext } from "react";
import { useParams } from "react-router-dom";
import { APIContext } from "../../api";
import * as SC from "./style";

const Groupedbuttons = () => {
	const { id } = useParams<{id: string}>();
	const { useCommonGood } = useContext(APIContext);
	const { processDueTime, minPledge, totalPledge, minPledgeDueTime } = useCommonGood(id);

	const buttons = [
		<Button key="one">{"Initiated At: "}</Button>,
		<Button key="dueTimePledge">{ processDueTime && "Raising Target Deadline: " + new Date(minPledgeDueTime * 1000).toUTCString()}</Button>,
		<Button key="dueTime">{ processDueTime && "Project Deadline: " + new Date(processDueTime * 1000).toUTCString()}</Button>,
		<Button key="for">{"Amount Pledged: " + totalPledge + " USDT"}</Button>,
		<Button key="totalPledge">{"Min Pledge: " + minPledge + " USDT"}</Button>,
	];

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

export default Groupedbuttons;