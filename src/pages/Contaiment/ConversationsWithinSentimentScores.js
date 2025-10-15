import React, {useEffect, useMemo, useState} from 'react';
import {useSelector} from 'react-redux';
import {formatter} from "../../utils/functions";
import {getNumberOfConversationsWithinSentimentScores, selectData} from "../../redux/reducers/dataSlice";

const ConversationsWithinSentimentScores = () => {
    const number = useSelector(getNumberOfConversationsWithinSentimentScores);

    return (<div
        className="u-flex u-flexColumn"
        style={{
            width: 180,
        }}
    >
                <span
                    className="u-text800 u-textBlue300 u-fontMedium">{formatter.insertThousandSeparators(number)}</span>
        <span className="u-text200 u-textNeutral80 u-fontMedium">CONVERSATIONS WITHIN SENTIMENT SCORES</span>
    </div>);
};

export default ConversationsWithinSentimentScores;
