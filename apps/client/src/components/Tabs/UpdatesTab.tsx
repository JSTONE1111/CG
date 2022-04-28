import React from 'react';
import * as SC from './style';
import { useCommonGood } from '../../context';
import { UpdateCell } from './UpdateCell';
import { observer } from 'mobx-react-lite';

export const UpdatesTab = observer(() => {
  const commonGood = useCommonGood();
  return (
    <SC.TabPanelWrapper>
      {commonGood.updates.map((update) => (
        <UpdateCell key={update.timestamp.toString()} update={update} />
      ))}
    </SC.TabPanelWrapper>
  );
});
