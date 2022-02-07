import moment from 'moment';
import { ethers } from 'ethers';
import { useContext } from 'react';
import { CommonGoodContext } from '../../context/CommonGoodContext';
import { DataBox } from '..';
import * as SC from './style';
import { DataBoxProps } from '../DataBox';

const DataPanel = () => {
  const commonGood = useContext(CommonGoodContext);
  const { metadata, minPledge, totalPledge, minPledgeDueTime, processDueTime } =
    commonGood.data;
  console.log(
    '🚀 ~ file: index.tsx ~ line 12 ~ DataPanel ~ ...abb',
    totalPledge
  );
  console.log(
    '🚀 ~ file: index.tsx ~ line 12 ~ DataPanel ~ minPledge',
    minPledge
  );
  const createdAt = metadata?.createdAt;
  const updates: string[] = [];

  const formatUSDC = (amount: number) => {
    const val = amount || 0;
    return ethers.utils.formatUnits(String(val), 6).toLocaleString();
  };
  const items: DataBoxProps[] = [
    { label: 'Amount pledged', value: formatUSDC(totalPledge), unit: 'USDC' },
    {
      label: 'Minimal raising target',
      value: formatUSDC(minPledge),
      unit: 'USDC',
    },
    {
      label: 'Raising target deadline',
      value: moment.unix(minPledgeDueTime).format('DD/MM/YYYY'),
    },
    {
      label: 'Project deadline',
      value: moment.unix(processDueTime).format('DD/MM/YYYY'),
    },
    { label: 'Initiated at', value: moment(createdAt).format('DD/MM/YYYY') },
  ];

  return (
    <SC.DataPanelWrapper itemCount={items.length}>
      {items.map((item) => (
        <DataBox
          value={item.value}
          label={item.label}
          key={item.label}
          toEpochValue={item?.toEpochValue}
          unit={item.unit}
        />
      ))}
      {updates === undefined || updates.length === 0 ? null : (
        <DataBox value={updates[0]} label="Latest update" fullWidth />
      )}
    </SC.DataPanelWrapper>
  );
};

export default DataPanel;
