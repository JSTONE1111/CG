import styled from "styled-components";
import Button from '@mui/material/Button';
import Collapse from '@mui/material/Collapse';
import IconButton from '@mui/material/IconButton';
import { TabPanelWrapper, TabSection, TabSectionTitle, TabSectionContent } from "../style";

export const JudgementBoardPanelWrapper = styled(TabPanelWrapper)`
`
export const JBSection = styled(TabSection)`
`
export const JBSectionTitle = styled(TabSectionTitle)`
`
export const JBSectionContent = styled(TabSectionContent)`
  `
export const JBEmptySection = styled(JBSectionContent)`
  text-align: center;
`

export const CasesList = styled.div`
`
export const CaseWrapper = styled.div`
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  column-gap: 1.5rem;
  align-items: center;
`

export const CaseDate = styled.div`
  flex-grow: 0;
  font-family: 'Avenir', sans-serif;
  font-size: 0.75rem;
  font-weight: normal;
  font-stretch: normal;
  font-style: normal;
  line-height: 2.33;
  letter-spacing: normal;
  text-align: left;
  color: rgba(49, 49, 49, 0.8);
`

export const CaseType = styled.div`
  flex-grow: 0;
  font-family: 'Avenir', sans-serif;
  font-size: 1rem;
  font-weight: normal;
  font-stretch: normal;
  font-style: normal;
  line-height: 1.75;
  letter-spacing: normal;
  text-align: left;
  color: var(--turquoise-blue);
`

export const CaseInitiator = styled.div`
`

export const CaseStatus = styled.div`
`

export const VerdictButton = styled(Button)`
&& {
  top: 50%; left: 50%;
  transform: translate(-50%,-50%);
  flex-grow: 0;
  opacity: 0.8;
  font-size: 1rem;
  font-weight: normal;
  font-stretch: normal;
  font-style: normal;
  line-height: 1.75;
  letter-spacing: normal;
  text-align: left;
  color: var(--common-dark-blue);


  font-family: 'Avenir', sans-serif;
  font-size: 1rem;
  font-weight: normal;
  font-stretch: normal;
  font-style: normal;
  line-height: 1.75;
  letter-spacing: normal;
  text-align: right;
  text-transform: none;
  color: #333;
}
`


export const NewCaseSection = styled(JBSection)`
  margin-top: -2.125rem;
  grid-template-columns: 1fr 6fr;

  > ${JBSectionContent} {
    padding-bottom: 1rem;
  }
`

export const NewCaseButton = styled(Button)`
&& {
  top: 50%; left: 50%;
  transform: translate(-50%,-50%);
  flex-grow: 0;
  opacity: 0.8;
  font-family: 'Avenir', sans-serif;
  font-size: 1rem;
  font-weight: normal;
  font-stretch: normal;
  font-style: normal;
  line-height: 1.75;
  letter-spacing: normal;
  text-align: left;
  text-transform: none;
  color: var(--common-dark-blue);
}
`

export const JBSeparator = styled.div`
  width: 100%;
  height: 1px;
  flex-grow: 0;
  margin: 39px 8px 0 0;
  background-color: rgba(0, 0, 0, 0.16);
`

export const JudgeInfoWrapper = styled.div`
    width: 100%;
    display: grid;
	  grid-template-columns: min-content 1fr min-content;
    gap: 0.5rem;
    align-items: start;
    margin: 0.75rem 0 0;
`

type ExpandButtonProps = {
  $expand: boolean;
}

export const ExpandButton = styled(IconButton) <ExpandButtonProps>`
  background-color: 'transparent';
  transform: ${(props) => (props.$expand ? 'rotate(90deg)' : 'rotate(0deg)')};
`

export const JudgeData = styled.div`
`
export const AboutLabel = styled.div`
  font-size: 0.875rem;
  line-height: 1.57;
  color: rgba(0, 26, 47, 0.66);
  margin-top: 1rem;
`

export const AboutText = styled.div`
  font-weight: normal;
  font-stretch: normal;
  font-style: normal;
  line-height: 1.5;
  letter-spacing: normal;
  text-align: left;
  color: var(--common-dark-blue);
`

export const ExpandDetails = styled(Collapse)`  
`

export const JudgeAddress = styled.div`
  font-family: 'Avenir', sans-serif;
  font-size: 1rem;
  font-weight: normal;
  font-stretch: normal;
  font-style: normal;
  line-height: 1.75;
  letter-spacing: normal;
  text-align: left;
  color: #7786ff;
`

export const VerifiedStatus = styled.div`
  font-weight: normal;
  font-stretch: normal;
  font-style: normal;
  line-height: 1.75;
  letter-spacing: normal;
  text-align: right;
  color: #058d9c;
`
