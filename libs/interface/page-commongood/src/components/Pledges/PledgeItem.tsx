import { Box, Flex, Text } from '@chakra-ui/react';
import Avatar from 'boring-avatars';
import TimeAgo from 'react-timeago';
import { formatEth } from '@commongood/shared/utils';
import { PledgeHistory } from '@commongood/shared/subgraph-client';
import { Observer } from 'mobx-react-lite';
import { useRootStore } from '../../../../feature-components/src';
import { useIsHydrated } from '@commongood/interface/components';

export type PledgeProps = {
  pledge: PledgeHistory[number];
};

export function PledgeItem({ pledge }: PledgeProps) {
  const { formatter } = useRootStore();
  const isHydrated = useIsHydrated();
  return (
    <Box pos="relative" px="6" py="4" border="1px solid #EDEDED" rounded="sm">
      <Flex justify="space-between">
        <Text fontSize="sm">
          {
            formatEth(pledge.amount, { precision: 4, suffix: 'Ξ ' })
              .formattedETHAmount
          }
        </Text>
        <Text color="gray.500" fontSize="xs">
          {isHydrated && <TimeAgo date={pledge.createdAt.getTime()} />}
        </Text>
      </Flex>
      <Flex alignContent="flex-start" mt="2">
        <Box flex="0 0 32px">
          <Avatar
            name={pledge.by}
            size="32px"
            variant="pixel"
            colors={['#82e150', '#5b5a1f', '#193da0']}
          />
        </Box>
        <Box flex="1 0" ml="2">
          <Observer>
            {() => (
              <Text mt="3px" color="gray.500" fontSize="sm">
                {formatter.formatAddressShort(pledge.by)}
              </Text>
            )}
          </Observer>
          <Text mt="2" color="gray.500" fontSize="sm" textAlign="left">
            {pledge.comment}
          </Text>
        </Box>
      </Flex>
    </Box>
  );
}
