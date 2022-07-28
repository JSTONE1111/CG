import {
  Text,
  Button,
  ModalFooter,
  Box,
  Input,
  HStack,
  FormHelperText,
  FormControl,
} from '@chakra-ui/react';
import { useCommonGoodStore } from '@commongood/interface/components';
import { formatEth } from '@commongood/shared/utils';

export function ExitModalFormContent() {
  const { exitStore } = useCommonGoodStore();

  function onSubmit() {
    exitStore.exit();
  }

  return (
    <form onSubmit={onSubmit}>
      <FormControl>
        <Text alignSelf="center" minW="160" fontWeight="bold">
          Amount of funds to withdraw
        </Text>
        <HStack alignSelf="center" paddingY="7">
          <Input
            borderWidth="0.5px"
            borderColor="rgba(236, 236, 236, 1);"
            borderRadius="2"
            disabled={true}
            placeholder="ETH"
            value={
              formatEth(exitStore.balance || '0', {
                precision: 18,
                padEnd: true,
                suffix: 'Ξ',
              }).formattedETHAmount
            }
          />
          <Text minW="-moz-fit-content">=</Text>
          <Input
            borderWidth="0.5px"
            borderColor="rgba(236, 236, 236, 1);"
            borderRadius="2"
            disabled={true}
            placeholder="USD"
            value="0"
          />
        </HStack>
        <Box paddingY="2">
          <FormHelperText>
            This amount is estimated and conditioned on...
          </FormHelperText>
        </Box>
      </FormControl>
      <ModalFooter alignSelf="center" pt="20" pb="7">
        <Button
          px="12"
          color="white"
          bgColor="#2093b2"
          colorScheme="cyan"
          rounded="3xl"
          type="submit"
        >
          Submit
        </Button>
      </ModalFooter>
    </form>
  );
}
