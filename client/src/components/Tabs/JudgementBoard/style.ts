import styled from "styled-components";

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
`
export const JBSection = styled.div`
    width: 100%;
    display: grid;
	grid-template-columns: 1fr 6fr;
	grid-gap: 2.5em;
`
export const JBSectionTitle = styled.div`
  font-family: 'Avenir', sans-serif;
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