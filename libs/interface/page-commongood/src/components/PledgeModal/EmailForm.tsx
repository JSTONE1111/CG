import { z } from 'zod';
import {
  Text,
  Box,
  FormControl,
  Input,
  VStack,
  FormErrorMessage,
  Button,
  HStack,
  FormHelperText,
  FormLabel,
  Flex,
} from '@chakra-ui/react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { useRootStore } from '../../../../feature-components/src';
import { observer } from 'mobx-react-lite';

export const EmailSubscriptionFormSchema = z.object({
  email: z.string().email(),
});
export type EmailSubscriptionForm = z.infer<typeof EmailSubscriptionFormSchema>;

export const EmailForm = observer(() => {
  const { commonGoodStore } = useRootStore();
  commonGoodStore?.userPledge;
  const form = useForm<EmailSubscriptionForm>({
    defaultValues: {
      email: '',
    },
    resolver: zodResolver(EmailSubscriptionFormSchema),
  });

  async function submitForm(values: EmailSubscriptionForm) {
    console.log(values);
  }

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
          mt="2"
          paddingY="7"
          direction="column"
        >
          <Input
            borderWidth="0.5px"
            borderColor="gray.300"
            borderRadius="2"
            placeholder="Email"
            maxW="70%"
            {...form.register('email')}
          />
          <FormHelperText alignSelf="left" textAlign="left" mt="2">
            We'll never share your email
          </FormHelperText>
          <Button
            h="40px"
            p="8px 16px"
            px="12"
            color="white"
            bg="#000000"
            borderRadius="40px"
            colorScheme="blackButton"
            rounded="3xl"
            type="submit"
            mt="8"
          >
            Subscribe to updates
          </Button>
          <FormErrorMessage>Error</FormErrorMessage>
        </Flex>
      </FormControl>
    </form>
  );
});
