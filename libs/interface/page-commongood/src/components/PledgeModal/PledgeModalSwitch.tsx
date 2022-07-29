import { Button, Flex } from '@chakra-ui/react';
import { observer } from 'mobx-react-lite';
import { useCommonGoodStore } from '@commongood/interface/components';
import { PledgeModalErrorContent } from './PledgeModalErrorContent';
import { PledgeModalFormContent } from './PledgeModalFormContent';
import { PledgeModalLoadingContent } from './PledgeModalLoadingContent';
import { PledgeModalSuccessContent } from './PledgeModalSuccessContent';
import { useEffect } from 'react';

export const PledgeModalSwitch = observer(() => {
  const { pledgeStore } = useCommonGoodStore();

  useEffect(() => {
    if (!pledgeStore.task.isLoading) {
      pledgeStore.task.reset();
    }
  }, []);

  if (pledgeStore.accountStore.notOnNetwork) {
    const { accountStore } = pledgeStore;
    return (
      <Flex align="center" justify="center" direction="column" flex="1">
        <Button
          bgColor={accountStore.supportedNetwork.color}
          colorScheme="black"
          onClick={() => pledgeStore.accountStore.requestChangeNetwork()}
        >
          {`Connect to ${accountStore.supportedNetwork.name}`}
        </Button>
      </Flex>
    );
  }

  switch (pledgeStore.task.status) {
    case 'error': {
      return <PledgeModalErrorContent />;
    }
    case 'loading': {
      return <PledgeModalLoadingContent />;
    }
    case 'success': {
      return <PledgeModalSuccessContent />;
    }
    case 'idle': {
      return <PledgeModalFormContent />;
    }
  }
});
