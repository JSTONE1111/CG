import { ComponentStory, ComponentMeta } from '@storybook/react';
import { ConnectButton as ConnectButtonComponent } from './ConnectButton';
import { appEnv } from '@commongood/interface/env';
import { RootStoreProvider } from '../RootStoreProvider';

export default {
  title: 'Components/ConnectButton',
  component: ConnectButtonComponent,
} as ComponentMeta<typeof ConnectButtonComponent>;

const Template: ComponentStory<typeof ConnectButtonComponent> = (args) => {
  return (
    <RootStoreProvider env={appEnv}>
      <ConnectButtonComponent {...args} />
    </RootStoreProvider>
  );
};

export const Primary = Template.bind({});

Primary.args = {};
