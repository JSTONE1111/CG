import * as SC from './style';
import { observer, Observer } from 'mobx-react-lite';
import { useRootStore, useCommonGood } from '@commongood/interface/components';
import { Container } from '@mui/system';
import { useTheme } from '@mui/material';

const Address = observer(({ address }: { address: string }) => {
  const { accountStore } = useRootStore();
  const account = accountStore.connection?.account;
  return (
    <p>
      {account && account.toLowerCase() === address.toLowerCase()
        ? `You`
        : address}
    </p>
  );
});

export const ProjectDetailsTab = () => {
  const commonGood = useCommonGood();
  const theme = useTheme();
  return (
    <Container
      maxWidth="lg"
      sx={{
        px: {
          xs: theme.spacing(4),
          sm: theme.spacing(10),
        },
      }}
    >
      <SC.TabPanelWrapper>
        <SC.TabSection>
          <SC.TabSectionTitle>General Description</SC.TabSectionTitle>
          <Observer>
            {() => (
              <SC.TabSectionContent>
                {commonGood.description}
              </SC.TabSectionContent>
            )}
          </Observer>
        </SC.TabSection>
        <SC.TabSection>
          <SC.TabSectionTitle>Initiator</SC.TabSectionTitle>
          <SC.TabSectionContent>
            <Observer>
              {() => (
                <>
                  <Address address={commonGood.initiator.address} />
                  {commonGood.initiator.info && (
                    <p style={{ marginTop: 16 }}>{commonGood.initiator.info}</p>
                  )}
                </>
              )}
            </Observer>
          </SC.TabSectionContent>
        </SC.TabSection>
        <SC.TabSection>
          <SC.TabSectionTitle>Project Contract</SC.TabSectionTitle>
          <SC.TabSectionContent>
            {commonGood.contractAddress}
          </SC.TabSectionContent>
        </SC.TabSection>
        <Observer>
          {() => (
            <SC.TabSectionContent>
              {commonGood.description}
            </SC.TabSectionContent>
          )}
        </Observer>
        <SC.TabSection>
          <SC.TabSectionTitle>Objectives</SC.TabSectionTitle>
          <Observer>
            {() => (
              <SC.TabSectionContent>
                {commonGood.objectives}
              </SC.TabSectionContent>
            )}
          </Observer>
        </SC.TabSection>
        <SC.TabSection>
          <SC.TabSectionTitle>Project Contract</SC.TabSectionTitle>
          <SC.TabSectionContent>
            {commonGood.contractAddress}
          </SC.TabSectionContent>
        </SC.TabSection>
        <Observer>
          {() => {
            if (commonGood.projectChannel) {
              return (
                <SC.TabSection>
                  <SC.TabSectionTitle>Project Channel</SC.TabSectionTitle>
                  <SC.TabSectionContent>
                    <Observer>
                      {() => (
                        <SC.Link
                          href={commonGood.projectChannel}
                          rel="nofollow noopener"
                        >
                          {commonGood.projectChannel}
                        </SC.Link>
                      )}
                    </Observer>
                  </SC.TabSectionContent>
                </SC.TabSection>
              );
            } else {
              return null;
            }
          }}
        </Observer>
        <SC.TabSection>
          <SC.TabSectionTitle>Objectives</SC.TabSectionTitle>
          <Observer>
            {() => (
              <SC.TabSectionContent>
                {commonGood.objectives}
              </SC.TabSectionContent>
            )}
          </Observer>
        </SC.TabSection>
      </SC.TabPanelWrapper>
    </Container>
  );
};
