import {
  Box,
  SimpleGrid,
  Container,
  ThemeProvider,
  GridItem,
  Tabs,
  TabList,
  Tab,
  TabPanels,
  TabPanel,
  Flex,
} from '@chakra-ui/react';
import { themeV2 } from '@commongood/interface/theme';
import { Hero } from './components/Hero';
import { MilestonesTimeline } from './components/Timeline';
import { PledgeHistoryList } from './components/Pledges';
import { PledgeModalButton } from './components/PledgeModalButton';
import { ExitModalButton } from './components/ExitModalButton';
import { PageSEO } from './components/PageSEO';

export function CommonGoodPage() {
  return (
    <ThemeProvider theme={themeV2}>
      <Box minW="62em">
        <PageSEO />
        <Hero />
        <Container variant="primary">
          <SimpleGrid minH="1000px" my="8" columns={12}>
            <GridItem colSpan={8}>
              <MilestonesTimeline />
            </GridItem>
            <GridItem pl="4" colSpan={4}>
              <Flex
                align="flex-end"
                justify="space-between"
                direction="row"
                gap="4"
              >
                <ExitModalButton />
                <PledgeModalButton />
              </Flex>
              <Flex h="full">
                <Box
                  w="1px"
                  h="full"
                  bg="linear-gradient(180deg, rgba(217, 217, 217, 0) 0%, #D9D9D9 50.52%, rgba(217, 217, 217, 0) 100%)"
                />
                <Tabs
                  flex="1"
                  mt="10"
                  ml="4"
                  borderColor="#EDEDED"
                  colorScheme="blackButton"
                >
                  <TabList>
                    <Tab
                      _selected={{ fontWeight: '700', borderColor: 'black' }}
                    >
                      Pledges
                    </Tab>
                    <Tab
                      _selected={{ fontWeight: '700', borderColor: 'black' }}
                    >
                      Updates
                    </Tab>
                  </TabList>
                  <TabPanels>
                    <TabPanel>
                      <Flex direction="column" gap="6">
                        <PledgeHistoryList />
                      </Flex>
                    </TabPanel>
                    <TabPanel />
                  </TabPanels>
                </Tabs>
              </Flex>
            </GridItem>
          </SimpleGrid>
        </Container>
      </Box>
    </ThemeProvider>
  );
}
