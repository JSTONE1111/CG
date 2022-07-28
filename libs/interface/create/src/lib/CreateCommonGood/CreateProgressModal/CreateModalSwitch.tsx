import React from 'react';
import { observer } from 'mobx-react-lite';
import { CreateModalLoadingContent } from './CreateModalLoadingContent';
import { useRootStore } from '@commongood/interface/components';
import { CreateModalSuccessContent } from './CreateModalSuccessContent';
import { CreateModalErrorContent } from './CreateModalErrorContent';

export const CreateModalSwitch = observer(() => {
  const {
    createCommonGoodStore: { result, task },
  } = useRootStore();
  switch (task.status) {
    case 'loading': {
      return <CreateModalLoadingContent />;
    }
    case 'error':
      return <CreateModalErrorContent message={`${result?.failedMessage}`} />;
    case 'success': {
      return (
        <CreateModalSuccessContent
          newCommonGood={task.data!.args.newCommonGood || task.data!.args[1]}
        />
      );
    }
    default: {
      return null;
    }
  }
});
