import styled from 'styled-components';
import { AvenirNextLTProRegularNormalRegalBl } from '@commongood/interface/theme';

export const DataBox = styled.div<{ fullWidth: boolean | undefined }>`
  padding: 1.5rem 2rem;
  &:not(:first-of-type) {
    border-left: 1px solid #e5e5e5;
  }

  ${({ fullWidth }) =>
    fullWidth &&
    `
      grid-column: 1 / -1;
      border-left: 0 !important;
      border-top: 1px solid #E6E6E6;
  `}
`;

export const DataBoxLabel = styled.div`
  ${AvenirNextLTProRegularNormalRegalBl}
  min-height: 20px;
  letter-spacing: 0;
  line-height: 20px;
  white-space: nowrap;
  font-size: 0.75rem;
  font-weight: normal;
  font-stretch: normal;
  font-style: normal;
  letter-spacing: normal;
  text-align: left;
  color: #0a4473;
`;

export const DataBoxValueWrapper = styled.div`
  display: flex;
  align-items: baseline;
`;
export const DataBoxValue = styled.div`
  font-family: 'Avenir', sans-serif;
  font-size: 1.375rem;
  font-weight: normal;
  font-stretch: normal;
  font-style: normal;
  line-height: 1.27;
  letter-spacing: normal;
  text-align: left;
  color: var(--common-dark-blue);
`;

export const DataBoxUnit = styled.div`
  font-family: 'Avenir', sans-serif;
  font-size: 0.75rem;
  line-height: 1.83;
  color: rgba(0, 26, 47, 0.6);
  margin-left: 0.2rem;
`;
