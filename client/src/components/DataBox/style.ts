import styled from "styled-components";

export const DataBox = styled.div<{ fullWidth: boolean | undefined }>`
  padding: 1.5rem 2rem;
  &:not(:first-of-type)  {
    border-left: 1px solid #E5E5E5;
  }
  
  ${({ fullWidth }) => fullWidth && `
      grid-column: 1 / -1;
      border-left: 0 !important;
      border-top: 1px solid #E6E6E6;
  `}
`;