import styled from 'styled-components';
import { styled as muiStyled } from '@mui/material/styles';
import { Box } from '@mui/material';

export const TabPanelWrapper = styled.div`
  flex-grow: 0;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: flex-start;
  gap: 2.5rem;
  padding: 2.5rem 0;
`;
export const TabSection = muiStyled(Box)(({ theme }) => ({
  width: '100%',
  display: 'flex',
  flexDirection: 'column',
  [theme.breakpoints.up('md')]: {
    display: 'grid',
    gridTemplateColumns: '1fr 6fr',
    gridGap: '2.5em',
  },
}));
export const TabSectionTitle = styled.div`
  font-size: 1rem;
  font-weight: 500;
  font-stretch: normal;
  font-style: normal;
  line-height: 1.75;
  letter-spacing: normal;
  text-align: left;
  color: var(--common-dark-blue);
`;
export const TabSectionContent = styled.div`
  align-self: stretch;
  justify-content: center;

  align-items: center;
  gap: 1.5rem;
  padding: 1rem;
  border-radius: 0.5rem;
  border: solid 1px #e5e5e5;
  background-color: #fff;
  overflow: hidden;

  font-family: 'Avenir', sans-serif;
  font-size: 1rem;
  font-weight: normal;
  font-stretch: normal;
  font-style: normal;
  line-height: 1.5;
  letter-spacing: normal;
  text-align: left;
  color: rgba(0, 26, 47, 0.77);
  white-space: break-spaces;
  word-break: break-word;
`;

export const TabSeparator = styled.div`
  width: 100%;
  height: 1px;
  flex-grow: 0;
  margin: 39px 8px 0 0;
  background-color: rgba(0, 0, 0, 0.16);
`;

export const Link = styled.a`
  font-family: 'Avenir', sans-serif;
  font-size: 16px;
  text-align: left;
  color: #4453cb;
  text-decoration: none;
`;

export const UpdateBox = styled.div`
  width: 719px;
  height: 28px;
  font-family: AvenirNextLTPro-Demi;
  font-size: 14px;
  line-height: 28px;
  text-align: left;
  color: #7786ff;
`;
