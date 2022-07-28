import { Box, Stack, Text, Heading, Flex } from '@chakra-ui/react';
import { BigNumber } from 'ethers';
import Image from 'next/image';
import { formatEthers } from '@commongood/shared/utils';

export type CgCardProps = {
  image?: string;
  title: string;
  raisedAmount: BigNumber;
  pledgers: number;
};
export function CgCard({ image, title, raisedAmount, pledgers }: CgCardProps) {
  return (
    <Box
      overflow="hidden"
      w="full"
      h="full"
      p="4"
      bg="white"
      border="1px solid #EDEDED"
    >
      <Box pos="relative" h="200px" mt={-6} mb={4} mx={-6} bg="gray.100">
        {image ? (
          <Image
            layout="fill"
            src={image}
            alt="Project main image"
            objectFit="cover"
            objectPosition="center"
          />
        ) : null}
      </Box>
      <Stack>
        <Heading as="h3" fontSize="lg" fontWeight="400">
          {title}
        </Heading>
        <Flex wrap="wrap" gap="6">
          <Flex as="p" align="flex-end" gap="2">
            <Text as="span" fontWeight="bold">
              {formatEthers(raisedAmount.sub(raisedAmount.mod(1e14)))}
            </Text>
            <Text as="span" fontSize="sm">
              Total Pledge
            </Text>
          </Flex>
          <Flex as="p" align="flex-end" gap="1">
            <Text as="span" fontWeight="bold">
              {pledgers.toLocaleString()}
            </Text>
            <Text as="span" fontSize="sm">
              Pledgers
            </Text>
          </Flex>
        </Flex>
      </Stack>
    </Box>
  );
}
