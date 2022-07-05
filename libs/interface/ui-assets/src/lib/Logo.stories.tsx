import { ComponentStory, ComponentMeta } from '@storybook/react';
import { Logo as LogoComponent } from './Logo';
import { extendTheme, Stack } from '@chakra-ui/react';
import { themeExtensions } from '@commongood/interface/theme';
import { merge } from 'lodash';

export default {
  title: 'Libraries/Assets/Logo',
  component: LogoComponent,
} as ComponentMeta<typeof LogoComponent>;

//👇 We create a “template” of how args map to rendering
const Template: ComponentStory<typeof LogoComponent> = (args) => {
  return (
    <Stack spacing={8}>
      <LogoComponent {...args} />
      <LogoComponent {...args} width={400} />
      <LogoComponent {...args} width={600} />
    </Stack>
  );
};

export const Primary = Template.bind({});
Primary.parameters = {
  chakra: {
    theme: extendTheme(
      merge({}, themeExtensions, {
        styles: {
          global: {
            body: {
              bg: 'blue.dark',
            },
          },
        },
      })
    ),
  },
};

Primary.args = {};
