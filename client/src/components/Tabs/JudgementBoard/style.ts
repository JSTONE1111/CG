import styled from "styled-components";
import IconButton, { IconButtonProps } from '@mui/material/IconButton';
import Collapse from '@mui/material/Collapse';

export const JudgementBoardPanelWrapper = styled.div`
	padding-left: 15rem;
	padding-right: 15rem;
  flex-grow: 0;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: flex-start;
  gap: 2.5rem;
  margin: 0 15rem 0;
  padding: 2.5rem 0;

  font-family: 'Avenir', sans-serif;
`
export const JBSection = styled.div`
    width: 100%;
    display: grid;
	  grid-template-columns: 1fr 6fr;
	  grid-gap: 2.5em;
`
export const JBSectionTitle = styled.div`
  font-size: 1rem;
  font-weight: 500;
  font-stretch: normal;
  font-style: normal;
  line-height: 1.75;
  letter-spacing: normal;
  text-align: left;
  color: var(--common-dark-blue);
`
export const JBSectionContent = styled.div`
  align-self: stretch;
  justify-content: center;
  text-align: left;
  align-items: center;
  gap: 24px;
  padding: 16px 24px 24px;
  border-radius: 8px;
  border: solid 1px #7786ff;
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

`

type ExpandButtonProps = {
  expand: boolean;
}

export const ExpandButton = styled(IconButton)<ExpandButtonProps>`
  background-color: 'transparent';
  transform: ${(props) => (props.expand ? 'rotate(90deg)' : 'rotate(0deg)')};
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
