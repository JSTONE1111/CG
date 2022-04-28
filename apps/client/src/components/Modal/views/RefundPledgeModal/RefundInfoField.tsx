import React from 'react';
import * as SC from './style';

export const RefundInfoField: React.VFC<{
  label: string;
  value?: string;
  suffix?: string;
}> = ({ label, value, suffix }) => (
  <SC.InfoField>
    <SC.InfoFieldLabel>{label}</SC.InfoFieldLabel>
    <SC.InfoFieldValueBox>
      <SC.InfoFieldValue>{value}</SC.InfoFieldValue>
      {suffix ? (
        <SC.InfoFieldValueSuffix>{suffix}</SC.InfoFieldValueSuffix>
      ) : null}
    </SC.InfoFieldValueBox>
  </SC.InfoField>
);
