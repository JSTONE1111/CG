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

const SHOW = true;

export const EmailForm = SHOW
  ? observer(() => {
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
              <Text color="#979797" fontSize="small">
                Please add an updated email address to receive important updates
                about the project.
              </Text>
            </Box>
            <VStack
              alignContent="flex-start"
              justifyContent="space-around"
              mt="2"
              paddingY="7"
            >
              <FormLabel alignSelf="flex-start" fontWeight="bold">
                Email
              </FormLabel>
              <Flex
                borderWidth={1}
                flex="1 1"
                alignSelf="flex-start"
                justifyContent={'space-between'}
              >
                <Input
                  borderWidth="0.5px"
                  borderColor="rgba(236, 236, 236, 1);"
                  borderRadius="2"
                  placeholder="email"
                  {...form.register('email')}
                />
                <Button
                  w="136px"
                  h="40px"
                  p="8px 16px"
                  px="12"
                  color="white"
                  bg="#000000"
                  borderRadius="40px"
                  colorScheme="blackButton"
                  rounded="3xl"
                  type="submit"
                >
                  Submit
                </Button>
              </Flex>
              <FormErrorMessage>Error</FormErrorMessage>
              <FormHelperText alignSelf="left" textAlign="left">
                {`We'll never share your email.`}
              </FormHelperText>
            </VStack>
          </FormControl>
        </form>
      );
    })
  : () => null;
