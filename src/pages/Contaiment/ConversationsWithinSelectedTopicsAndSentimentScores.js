import React from 'react';
import {useSelector} from 'react-redux';
import {formatter} from '../../utils/functions';
import {getNumberOfConversationsWithinSelectedTopicsAndSentimentScores} from "../../redux/reducers/dataSlice";

const ConversationsWithinSelectedTopicsAndSentimentScores = () => {
    const number = useSelector(getNumberOfConversationsWithinSelectedTopicsAndSentimentScores);

    return (
        <div
            className="u-flex u-flexColumn"
            style={{
                width: 180,
            }}
        >
            <span className="u-text800 u-textBlue300 u-fontMedium">{formatter.insertThousandSeparators(number)}</span>
            <span className="u-text200 u-textNeutral80 u-fontMedium">CONVERSATIONS WITHIN SELECTED TOPICS AND SENTIMENT SCORES</span>
        </div>
    );
};

export default ConversationsWithinSelectedTopicsAndSentimentScores;
