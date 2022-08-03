import { Text, Box, Flex } from '@chakra-ui/react';
import { EmailForm } from './EmailForm';

export const PledgeModalSuccessContent = () => {
  return (
    <>
      <Flex align="center" justify="center" direction="column" flex="1">
        <Text fontSize="3xl" fontWeight="bold" textAlign="center">
          Thank you! 🙏
        </Text>
      </Flex>
      <Box alignContent="center" flex="1 1" paddingY="2">
        <EmailForm />
      </Box>
    </>
  );
};
