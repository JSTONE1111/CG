import moment from "moment";
import { ethers } from "ethers";
import { useContext } from "react";
import { CommonGoodContext } from "context/CommonGoodContext";
import { DataBox } from "components";
import * as SC from "./style";

const DataPanel = () => {
	const commonGood = useContext(CommonGoodContext);
	const { metadata, minPledge, totalPledge, minPledgeDueTime, processDueTime } = commonGood.state;
	console.log("🚀 ~ file: index.tsx ~ line 12 ~ DataPanel ~ ...abb", totalPledge)
	console.log("🚀 ~ file: index.tsx ~ line 12 ~ DataPanel ~ minPledge", minPledge)
	const createdAt = metadata?.createdAt
	const updates: string[] = ["Update"];

	const formatUSDC = (amount: number) => {
		const val = amount || 0;
		return ethers.utils.formatUnits(String(val), 6).toLocaleString();
	}
	const items = [
		{ key: 'Amount pledged', value: formatUSDC(totalPledge), unit: 'USDC' },
		{ key: 'Minimal raising target', value: formatUSDC(minPledge), unit: 'USDC' },
		{ key: 'Raising target deadline', value: moment.unix(minPledgeDueTime).format('DD/MM/YYYY') },
		{ key: 'Project deadline', value: moment.unix(processDueTime).format('DD/MM/YYYY') },
		{ key: 'Initiated at', value: moment(createdAt).format('DD/MM/YYYY') },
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
			{
				(updates === undefined || updates.length === 0) ? null :
					<DataBox
						value={updates[0]}
						label="Latest update"
						fullWidth
					/>
			}
		</SC.DataPanelWrapper>
	)
}

export default DataPanel;
