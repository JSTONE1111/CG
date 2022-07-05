import {
  Box,
  Flex,
  IconButton,
  Stack,
  Link,
  useDisclosure,
  Grid,
  GridItem,
  Drawer,
  DrawerOverlay,
  DrawerContent,
  DrawerCloseButton,
  Divider,
  StackProps,
  chakra,
  ChakraProvider,
} from '@chakra-ui/react';
import NextLink from 'next/link';
import { HamburgerIcon } from '@chakra-ui/icons';
import { Logo } from '@commongood/interface/assets';
import { ConnectButton } from '@commongood/interface/components';
import { theme } from '@commongood/interface/theme';

export interface NavbarProps {}
export function Navbar(props: NavbarProps) {
  const drawerDisclosure = useDisclosure();

  return (
    <ChakraProvider theme={theme}>
      <Flex align="center" h={70} py="4" color="white" bg="transparent">
        <Grid
          alignItems="center"
          templateRows="1"
          templateColumns={{ base: '1fr', md: '210px 1fr 210px' }}
          w="100%"
        >
          <GridItem>
            <NextLink href="/">
              <a>
                <Logo height={30} />
              </a>
            </NextLink>
          </GridItem>
          <DesktopNav display={{ base: 'none', md: 'flex' }} />
          <Flex justify="end" display={{ base: 'none', md: 'flex' }}>
            <ConnectButton />
          </Flex>
        </Grid>
        <Box
          flex={{ base: '1', md: 'auto' }}
          display={{ base: 'flex', md: 'none' }}
        >
          <IconButton
            aria-label="Toggle Navigation"
            icon={<HamburgerIcon w="5" h="5" />}
            onClick={drawerDisclosure.onOpen}
            variant="ghost"
          />
        </Box>
      </Flex>
      <Drawer
        isOpen={drawerDisclosure.isOpen}
        onClose={drawerDisclosure.onClose}
        size="2xs"
      >
        <DrawerOverlay bg="rgba(0, 26, 47, 0.7)" />
        <DrawerContent px="6" py="8" bg="white" borderStartRadius="2xl">
          <DrawerCloseButton top="5" right="7" color="blue.dark" />
          <Flex justify="space-between" direction="column" h="100%">
            <Stack mt="28">
              <MobileNav />
              <Divider mt="8" mb="10" borderColor="rgba(0, 0, 0, 0.08)" />
              <ConnectButton
                onClick={() => {
                  drawerDisclosure.onClose();
                }}
              />
            </Stack>
            <Logo variant="dark" height={18} />
          </Flex>
        </DrawerContent>
      </Drawer>
    </ChakraProvider>
  );
}

const DesktopNav = (props: StackProps) => {
  return (
    <Stack justifyContent="center" direction="row" spacing={2} {...props}>
      {NAV_ITEMS.map((navItem) => (
        <NextLink href={navItem.href ?? '#'} key={navItem.label} passHref>
          <Link p={2} color="white" fontSize="md">
            {navItem.label}
          </Link>
        </NextLink>
      ))}
    </Stack>
  );
};

const MobileNav = () => {
  return (
    <Stack justifyContent="center" direction="column" spacing={4}>
      {MOBILE_NAV_ITEMS.map((navItem) => (
        <NextLink key={navItem.label} href={navItem.href ?? '#'}>
          <Link p={2} color="black" fontSize="md" textAlign="center">
            {navItem.label}
          </Link>
        </NextLink>
      ))}
    </Stack>
  );
};

interface NavItem {
  label: string;
  href?: string;
}

const NAV_ITEMS: Array<NavItem> = [
  {
    label: 'Initiate CG',
    href: '/create',
  },
  {
    label: 'How it works',
    href: '#',
  },
];

const MOBILE_NAV_ITEMS: Array<NavItem> = [
  {
    label: 'Home',
    href: '/',
  },
  {
    label: 'Initiate CG',
    href: '/create',
  },
  {
    label: 'How it works',
    href: '#',
  },
  {
    label: 'Contact',
    href: '#',
  },
];
