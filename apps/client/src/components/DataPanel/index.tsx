import moment from 'moment';
import { ethers } from 'ethers';
import { observer } from 'mobx-react-lite';
import * as SC from './style';
import DataBox, { DataBoxProps } from '../DataBox';
import { useCommonGood } from '../../context';
import { ObservableCommonGood } from '@commongood/shared/models';

const toEpochValue = 0;
const dataPanelItems: Record<
  string,
  (commonGood: ObservableCommonGood) => DataBoxProps
> = {
  amountPledged: (commonGood: ObservableCommonGood) => ({
    label: 'Amount pledged',
    value: ethers.utils
      .formatUnits(
        commonGood.totalPledge,
        commonGood.metadata.pledgeToken.decimals
      )
      .toLocaleString(),
    unit: commonGood.metadata.pledgeToken.symbol,
    toEpochValue,
  }),
  minimalRaisingTarget: (commonGood: ObservableCommonGood) => ({
    label: 'Minimal raising target',
    value: ethers.utils
      .formatUnits(
        commonGood.minPledge,
        commonGood.metadata.pledgeToken.decimals
      )
      .toLocaleString(),
    unit: commonGood.metadata.pledgeToken.symbol,
    toEpochValue,
  }),
  raisingTargetDeadline: (commonGood: ObservableCommonGood) => ({
    label: 'Raising target deadline',
    value: moment(commonGood.minPledgeDueTime || 0).fromNow(),
  }),
  projectDeadline: (commonGood: ObservableCommonGood) => ({
    label: 'Project deadline',
    value: moment(commonGood.processDueTime || 0).fromNow(),
    toEpochValue,
  }),
  // initiatedAt: (commonGood: ObservableCommonGood) => ({
  //   label: 'Initiated at',
  //   value: moment(commonGood.createdAt || 0).fromNow(),
  //   toEpochValue,
  // }),
};

const DataPanelBox: React.VFC<DataBoxProps> = ({
  value,
  label,
  unit,
  toEpochValue = 0,
}) => (
  <DataBox
    value={value}
    label={label}
    key={label}
    toEpochValue={toEpochValue}
    unit={unit}
  />
);

const DataPanel = observer(() => {
  const commonGood = useCommonGood();
  return (
    <SC.DataPanelWrapper itemCount={Object.keys(dataPanelItems).length}>
      {Object.entries(dataPanelItems).map(([key, fn]) => (
        <DataPanelBox key={key} {...fn(commonGood)} />
      ))}
      {commonGood.updates.filter((update) => update.type === 'ANNOUNCEMENT')
        .length > 0 ? (
        <DataBox
          value={moment(commonGood.updates[0].timestamp || 0).fromNow()}
          label="Latest update"
          fullWidth
        />
      ) : null}
    </SC.DataPanelWrapper>
  );
});

export default DataPanel;
