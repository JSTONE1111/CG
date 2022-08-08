import { z } from 'zod';
import {
  Text,
  Box,
  FormControl,
  Input,
  FormErrorMessage,
  Button,
  FormHelperText,
  Flex,
} from '@chakra-ui/react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { useCommonGoodStore } from '@commongood/interface/components';
import { observer } from 'mobx-react-lite';
import { useCallback } from 'react';

export const EmailSubscriptionFormSchema = z.object({
  email: z.string().email(),
});
export type EmailSubscriptionForm = z.infer<typeof EmailSubscriptionFormSchema>;

export const EmailForm = observer(() => {
  const { subscribeStore } = useCommonGoodStore();

  const form = useForm<EmailSubscriptionForm>({
    defaultValues: {
      email: '',
    },
    resolver: zodResolver(EmailSubscriptionFormSchema),
  });

  const submitForm = useCallback((values: EmailSubscriptionForm) => {
    subscribeStore.fetch({ email: values.email });
  }, []);

  return (
    <form onSubmit={form.handleSubmit(submitForm)}>
      <FormControl>
        <Box paddingY="1">
          <Text color="gray" textAlign="center">
            Please add an updated email address to receive important updates
            about the project.
          </Text>
        </Box>
        <Flex
          align="center"
          justify="center"
          direction="column"
          mt="2"
          paddingY="7"
        >
          <Input
            maxW="70%"
            borderWidth="0.5px"
            borderColor="gray.300"
            borderRadius="2"
            placeholder="Email"
            {...form.register('email')}
          />
          <FormHelperText alignSelf="left" mt="2" textAlign="left">
            We will never share your email
          </FormHelperText>
          <Button
            h="40px"
            mt="8"
            p="8px 16px"
            px="12"
            color="white"
            bg="#000000"
            borderRadius="40px"
            colorScheme="blackButton"
            isLoading={subscribeStore.task.isLoading}
            loadingText="Subscribing..."
            rounded="3xl"
            type="submit"
          >
            Subscribe to updates
          </Button>
          <FormErrorMessage>Error</FormErrorMessage>
        </Flex>
      </FormControl>
    </form>
  );
});
