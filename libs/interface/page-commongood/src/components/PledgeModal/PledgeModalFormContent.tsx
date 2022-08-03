import {
  Text,
  Button,
  ModalFooter,
  Box,
  Input,
  HStack,
  FormHelperText,
  FormControl,
  Textarea,
  FormErrorMessage,
} from '@chakra-ui/react';
import { useForm } from 'react-hook-form';
import {
  useCommonGoodStore,
  useCurrencyStore,
} from '@commongood/interface/components';
import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { parseNumber, toEth } from '@commongood/shared/utils';

const FormSchema = z.object({
  amount: z.string(),
  comment: z.string().default(''),
});

export type PledgeFormValues = z.infer<typeof FormSchema>;

export function PledgeModalFormContent() {
  const [focus, setFocus] = useState('none');
  const { fromUsd, toUsd } = useCurrencyStore();
  const { pledgeStore } = useCommonGoodStore();
  const form = useForm<PledgeFormValues>({
    defaultValues: {
      amount: '0',
    },
    resolver: zodResolver(FormSchema),
  });

  function onSubmit(values: PledgeFormValues) {
    try {
      pledgeStore.pledge({
        comment: values.comment,
        amount: toEth(values.amount),
      });
    } catch (error) {
      form.setError('amount', {
        message: 'invalid eth amount',
      });
    }
  }

  return (
    <form onSubmit={form.handleSubmit(onSubmit)}>
      <FormControl>
        <HStack alignSelf="center" paddingY="7">
          <Text alignSelf="center" minW="160" fontWeight="bold">
            Insert an amount
          </Text>

          <Input
            borderWidth="0.5px"
            borderColor="rgba(236, 236, 236, 1);"
            borderRadius="2"
            placeholder="ETH"
            {...form.register('amount', {
              validate: (amount) => {
                const parsedAmount = parseNumber(amount);
                if (!parsedAmount || parsedAmount <= 0) {
                  return 'Invalid Eth Amount';
                }
                return undefined;
              },
            })}
          />
          {form.formState.errors.amount &&
            form.formState.errors.amount.message && (
              <FormErrorMessage>
                {form.formState.errors.amount.message}
              </FormErrorMessage>
            )}
          <Text minW="-moz-fit-content">=</Text>
          <Input
            borderWidth="0.5px"
            borderColor="rgba(236, 236, 236, 1);"
            borderRadius="2"
            onBlur={() => setFocus('none')}
            onChange={(event) => {
              form.setValue('amount', fromUsd(event.currentTarget.value));
            }}
            onFocus={() => setFocus('usd')}
            placeholder="USD"
            {...(focus !== 'usd'
              ? { value: toUsd(form.watch('amount')) }
              : null)}
          />
        </HStack>
        <Box paddingY="2">
          <FormHelperText>
            This amount is estimated and conditioned on...
          </FormHelperText>
        </Box>
        <HStack justifyContent="flex-start" alignSelf="center" paddingY="7">
          <Text alignSelf="flex-start" minW="160" fontWeight="bold">
            Add Comment
          </Text>
          <Textarea
            p="16px 16px 16px"
            fontSize="md"
            borderWidth="0.5px"
            borderColor="rgba(236, 236, 236, 1);"
            borderRadius="2"
            resize="none"
            rows={3}
            size="lg"
            {...form.register('comment', {
              validate: (text) => {
                if (text.length) {
                  return 'Must leave a comment';
                }
                if (text.length > 300) {
                  return 'Max Character Count is 300';
                }
                return undefined;
              },
            })}
          />
        </HStack>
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
