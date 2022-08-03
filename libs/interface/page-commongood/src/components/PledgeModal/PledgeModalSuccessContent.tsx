import { Text, Box } from '@chakra-ui/react';
import { EmailForm } from './EmailForm';

export const PledgeModalSuccessContent = () => {
  return (
    <>
      <Box alignContent="center" flex="1 1" paddingY="2">
        <Text fontSize="3xl" fontWeight="bold" textAlign="center">
          Thank you! 🙏
        </Text>
      </Box>
      <EmailForm />
    </>
  );
};
