import { Text, Box } from '@chakra-ui/react';

export const PledgeModalSuccessContent = () => {
  return (
    <>
      <Text fontSize="3xl" fontWeight="bold">
        Thank you! 🙏
      </Text>
      <Box paddingY="2">
        <Text fontSize="small">
          Please add an updated email address to receive important updates about
          the project.
        </Text>
      </Box>
    </>
  );
};
