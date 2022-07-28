import { ComponentStory, ComponentMeta } from '@storybook/react';
import { themeExtensions } from '@commongood/interface/theme';
import { LegacyNavbar as NavbarComponent } from './Navbar';
import { extendTheme } from '@chakra-ui/react';
import { merge } from 'lodash';
import { appEnv } from '@commongood/interface/env';
import { RootStoreProvider } from '@commongood/interface/components';

export default {
  title: 'Libraries/Layouts/Navbar',
  component: NavbarComponent,
} as ComponentMeta<typeof NavbarComponent>;

//👇 We create a “template” of how args map to rendering
const Template: ComponentStory<typeof NavbarComponent> = (args) => (
  <RootStoreProvider env={appEnv}>
    <NavbarComponent {...args} />
  </RootStoreProvider>
);

export const Navbar = Template.bind({});

Navbar.args = {};
Navbar.parameters = {
  layout: 'fullscreen',
  chakra: {
    theme: extendTheme(
      merge({}, themeExtensions, {
        styles: { global: { body: { bg: 'blue.dark' } } },
      })
    ),
  },
};
