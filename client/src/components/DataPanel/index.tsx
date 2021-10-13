import * as SC from "./style";
import { DataBox } from "components";

const DataPanel = () => {
	const items = [
		{key: 'Initiated at', value: '12/6/2021'},
		{key: 'Raising target deadline', value: '121212', toEpochValue: 1646149714},
		{key: 'Project deadline', value: '121212'},
		{key: 'Minimal raising target', value: '121212', unit:'USDC'},
		{key: 'Amount pledged', value: '121212', unit:'USDC'}
	];

	return (
		<SC.DataPanelWrapper itemCount={items.length}>
			{items.map((item) => (
					<DataBox
						value={item.value}
						label={item.key}
						key={item.key}
						toEpochValue={item.toEpochValue}
						unit={item.unit}
					/>
				)
			)}
			<DataBox
				value={"asdsadas"}
				label="Latest update"
				fullWidth
			/>
		</SC.DataPanelWrapper>
	)
}

export default DataPanel;
