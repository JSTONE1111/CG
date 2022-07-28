import { Text, Button } from '@chakra-ui/react';
import Link from 'next/link';

export const CreateModalSuccessContent = ({
  newCommonGood,
}: {
  newCommonGood: string;
}) => {
  return (
    <>
      <Text fontSize="3xl">Thank you! 🙏</Text>
      <Link href={`/cg/${newCommonGood}`} passHref>
        <Button as="a" mt="8" px="12" colorScheme="blackButton">
          Open Project
        </Button>
      </Link>
    </>
  );
};
