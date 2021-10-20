import styled from "styled-components";

export const DataPanelWrapper = styled.div<{ itemCount: number }>`
  max-width: 1280px;
  margin: 0 auto;
  position: relative;
  display: grid;
  grid-template-columns: repeat(${({itemCount}) => itemCount}, 1fr);
  min-height: 6rem;
  width: 100%;
  background: #FFFFFF;
  border: 1px solid #E6E6E6;
  box-sizing: border-box;
  border-radius: 12px;
  transform: translateY(-50%);
  z-index: 1;
`