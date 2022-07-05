import React from 'react';
import * as SC from './style';
import { UpdateCell } from './UpdateCell';
import { observer } from 'mobx-react-lite';
import { useCommonGoodStore } from '@commongood/interface/components';

export const UpdatesTab = observer(() => {
  const { updates } = useCommonGoodStore();
  return (
    <SC.TabPanelWrapper>
      {updates.map((update) => (
        <UpdateCell key={update.timestamp.toString()} update={update} />
      ))}
    </SC.TabPanelWrapper>
  );
});
