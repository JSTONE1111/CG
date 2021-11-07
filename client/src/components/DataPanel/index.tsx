import { APIContext } from "api";
import { DataBox } from "components";
import moment from "moment";
import { useContext } from "react";
import { useParams } from "react-router-dom";
import * as SC from "./style";

const DataPanel = () => {
	const { id } = useParams<{ id: string }>();
	const { useCommonGood } = useContext(APIContext);
	const { metadata, minPledge, totalPledge, minPledgeDueTime, processDueTime } = useCommonGood(id);
	console.log("🚀 ~ file: index.tsx ~ line 12 ~ DataPanel ~ ...abb", totalPledge)
  console.log("🚀 ~ file: index.tsx ~ line 12 ~ DataPanel ~ minPledge", minPledge)
	const createdAt = metadata?.createdAt

	const items = [
		{ key: 'Initiated at', value: moment(createdAt).toLocaleString() },
		{ key: 'Raising target deadline', value: moment.unix(minPledgeDueTime).toLocaleString() },
		{ key: 'Project deadline', value: moment.unix(processDueTime).toLocaleString() },
		{ key: 'Minimal raising target', value: minPledge.toString(), unit: 'USDC' },
		{ key: 'Amount pledged', value: totalPledge.toString(), unit: 'USDC' }
	];

	return (
		<SC.DataPanelWrapper itemCount={items.length}>
			{items.map((item) => (
					<DataBox
						value={item.value}
						label={item.key}
						key={item.key}
						//@ts-ignore
						toEpochValue={item?.toEpochValue}
						unit={item.unit}
					/>
				)
			)}
			<DataBox
				value={""}
				label="Latest update"
				fullWidth
			/>
		</SC.DataPanelWrapper>
	)
}

export default DataPanel;
