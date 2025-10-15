import React from 'react';
import {useDispatch, useSelector} from 'react-redux';

import CustomSlider from './CustomSlider';
import {updateMaxIntentCoverage} from "../../redux/reducers/dataSlice";

const IntentCoverage = () => {
  const maxIntentCoverage = useSelector(state => state.data.data["selected_intent_coverage"]);
  const dispatch = useDispatch();

  const handleAfterChange = (value) => {
    dispatch(updateMaxIntentCoverage(value));
  };

  return (
    <div className="u-flex u-flexColumn">
      <div className="u-text200 u-fontMedium u-textNeutral80 u-marginBottomExtraSmall">INTENT COVERAGE</div>
      <CustomSlider value={maxIntentCoverage} handleAfterChange={handleAfterChange} />
    </div>
  );
};

export default IntentCoverage;
