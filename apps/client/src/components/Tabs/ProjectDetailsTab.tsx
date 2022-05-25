import React from 'react';
import * as SC from './style';
import { Observer } from 'mobx-react-lite';
import { useAccountStore, useCommonGood } from '../../context';

const Address: React.VFC<{ address: string }> = ({ address }) => {
  const accountStore = useAccountStore();
  const account = accountStore.connection?.account;
  return (
    <p>
      {account && account.toLowerCase() === address.toLowerCase()
        ? `You`
        : address}
    </p>
  );
};

export const ProjectDetailsTab = () => {
  const commonGood = useCommonGood();
  return (
    <SC.TabPanelWrapper>
      <SC.TabSection>
        <SC.TabSectionTitle>General Description</SC.TabSectionTitle>
        <Observer>
          {() => (
            <SC.TabSectionContent>
              {commonGood.metadata.description}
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
        {() => {
          if (commonGood.metadata.projectChannel) {
            return (
              <SC.TabSection>
                <SC.TabSectionTitle>Project Channel</SC.TabSectionTitle>
                <SC.TabSectionContent>
                  <Observer>
                    {() => (
                      <SC.Link
                        href={commonGood.metadata.projectChannel}
                        rel="nofollow noopener"
                      >
                        {commonGood.metadata.projectChannel}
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
              {commonGood.metadata.objectives}
            </SC.TabSectionContent>
          )}
        </Observer>
      </SC.TabSection>
    </SC.TabPanelWrapper>
  );
};
