import { CappedText } from '@gvrs/chakra-capsize';
import { useCommonGood } from '@commongood/interface/components';
import {
  COMMONGOOD_STATS_FAILED,
  COMMONGOOD_STATS_SUCCEEDED,
  COMMONGOOD_STATUS_ACTIVE,
} from '@commongood/shared/subgraph-utils';
import { observer } from 'mobx-react-lite';

const statusBadgeColorMap = {
  [COMMONGOOD_STATUS_ACTIVE]: {
    color: '#7C9378',
    title: 'Active',
  },
  [COMMONGOOD_STATS_SUCCEEDED]: {
    color: '#37B0BB',
    title: 'Completed',
  },
  [COMMONGOOD_STATS_FAILED]: {
    color: '#DD5E2D',
    title: 'Failed',
  },
};

export const StatusBadge = observer(() => {
  const commonGood = useCommonGood();
  return (
    <CappedText
      as="span"
      display="inline-block"
      pr="24"
      pl="12"
      py="4"
      color="white"
      fontSize="2xl"
      textTransform="capitalize"
      bg={statusBadgeColorMap[commonGood.state].color}
      borderRadius="md"
    >
      {statusBadgeColorMap[commonGood.state].title}
    </CappedText>
  );
});
