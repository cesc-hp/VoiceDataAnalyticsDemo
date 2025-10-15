import React from 'react';
import {useDispatch, useSelector} from 'react-redux';

import CustomSlider from './CustomSlider';
import {updateMaxFlowComplexity} from "../../redux/reducers/dataSlice";

const FlowComplexity = () => {
    const maxFlowComplexity = useSelector(state => state.data.data["selected_flow_complexity"]);

    const dispatch = useDispatch();
    const handleAfterChange = (value) => {
        dispatch(updateMaxFlowComplexity(value));
    };

    return (
        <div className="u-flex u-flexColumn">
            <div className="u-text200 u-fontMedium u-textNeutral80 u-marginBottomExtraSmall">FLOW COMPLEXITY</div>
            <CustomSlider value={maxFlowComplexity} handleAfterChange={handleAfterChange}/>
        </div>
    );
};

export default FlowComplexity;
