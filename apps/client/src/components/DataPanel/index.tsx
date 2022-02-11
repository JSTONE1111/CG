import moment from 'moment';
import { ethers } from 'ethers';
import { useContext } from 'react';
import { CommonGoodContext } from '../../context/CommonGoodContext';
import { DataBox } from '..';
import * as SC from './style';
import { DataBoxProps } from '../DataBox';
import { usePledgeToken } from '../../hooks/usePledgeToken';

const DataPanel = () => {
  const commonGood = useContext(CommonGoodContext);
  const pledgeToken = usePledgeToken();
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

  const formatAmount = (amount: number) => {
    const val = amount || 0;
    return ethers.utils
      .formatUnits(String(val), pledgeToken?.decimals || 0)
      .toLocaleString();
  };

  const items: DataBoxProps[] = [
    {
      label: 'Amount pledged',
      value: formatAmount(totalPledge),
      unit: pledgeToken?.symbol,
    },
    {
      label: 'Minimal raising target',
      value: formatAmount(minPledge),
      unit: pledgeToken?.symbol,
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
