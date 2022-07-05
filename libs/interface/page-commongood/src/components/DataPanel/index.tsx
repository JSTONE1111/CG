import moment from 'moment';
import { ethers } from 'ethers';
import { observer } from 'mobx-react-lite';
import * as SC from './style';
import DataBox, { DataBoxProps } from '../DataBox';
import { useCommonGoodStore } from '@commongood/interface/components';
import { CommonGoodsStoreModel } from '@commongood/shared/models';

const toEpochValue = 0;
const dataPanelItems: Record<
  string,
  (commonGood: CommonGoodsStoreModel) => DataBoxProps
> = {
  amountPledged: (commonGood: CommonGoodsStoreModel) => ({
    label: 'Amount pledged',
    value: ethers.utils
      .formatUnits(commonGood.balance, commonGood.pledgeToken.decimals)
      .toLocaleString(),
    unit: commonGood.pledgeToken.symbol,
    toEpochValue,
  }),
  minimalRaisingTarget: (commonGood: CommonGoodsStoreModel) => ({
    label: 'Minimal raising target',
    value: ethers.utils
      .formatUnits(commonGood.minPledgeAmount, commonGood.pledgeToken.decimals)
      .toLocaleString(),
    unit: commonGood.pledgeToken.symbol,
    toEpochValue,
  }),
  raisingTargetDeadline: (commonGood: CommonGoodsStoreModel) => ({
    label: 'Raising target deadline',
    value: moment(commonGood.fundingDueAt || 0).fromNow(),
  }),
  projectDeadline: (commonGood: CommonGoodsStoreModel) => ({
    label: 'Project deadline',
    value: moment(commonGood.verdictDueAt || 0).fromNow(),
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
  const { commonGood, updates } = useCommonGoodStore();
  return (
    <SC.DataPanelWrapper>
      {Object.entries(dataPanelItems).map(([key, fn]) => (
        <DataPanelBox key={key} {...fn(commonGood)} />
      ))}
      {updates.filter((update) => update.type === 'ANNOUNCEMENT').length > 0 ? (
        <DataBox
          value={moment(updates[0].timestamp || 0).fromNow()}
          label="Latest update"
          fullWidth
        />
      ) : null}
    </SC.DataPanelWrapper>
  );
});

export default DataPanel;
