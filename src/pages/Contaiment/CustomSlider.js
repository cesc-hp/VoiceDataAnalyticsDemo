import React, { useState } from 'react';
import { Slider } from '@ahaui/react';

const CustomSlider = ({ value, handleAfterChange }) => {
  // Use round to avoid 0.57 * 100 = 56.9999999999
  const [localValue, setLocalValue] = useState(Math.round(value * 100));

  return (
    <div
      className="u-flex u-flexNoWrap u-justifyContentBetween"
      style={{
        width: 300,
      }}
    >
      <Slider
        min={0}
        max={100}
        step={1}
        value={localValue}
        onChange={setLocalValue}
        onAfterChange={() => {
          handleAfterChange(localValue / 100);
        }}
        variant="primary"
        style={{
          width: 245,
        }}
      />

      <span
        className="u-textGray"
        style={{
          whiteSpace: 'nowrap',
          marginTop: '-3px',
        }}
      >
        {`${localValue}%`}
      </span>
    </div>
  );
};

export default CustomSlider;
