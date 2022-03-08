import React, { useState } from 'react';
import ToggleButtonGroup from 'react-bootstrap/ToggleButtonGroup';
import ToggleButton from 'react-bootstrap/ToggleButton';

export enum SafeToggleValue {
  new,
  existing,
}

export const NewOrExistingSafeToggleHOC: React.VFC<{
  children: React.VFC<{
    toggleValue: SafeToggleValue;
  }>;
}> = ({ children }) => {
  const [toggleValue, setToggleValue] = useState<SafeToggleValue>(
    SafeToggleValue.new
  );
  return (
    <div>
      <ToggleButtonGroup
        type="radio"
        name="optins"
        value={toggleValue}
        onChange={(val: SafeToggleValue) => setToggleValue(val)}
      >
        <ToggleButton id="tbg-btn-1" value={SafeToggleValue.new}>
          Create New Safe
        </ToggleButton>
        <ToggleButton id="tbg-btn-2" value={SafeToggleValue.existing}>
          Connect to an existing Safe
        </ToggleButton>
      </ToggleButtonGroup>
      {children({ toggleValue })}
    </div>
  );
};
