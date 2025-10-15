import React, {useMemo} from 'react';
import {useSelector} from 'react-redux';
import {formatter} from '../../utils/functions';
import zip from 'lodash/zip';
import {selectData} from "../../redux/reducers/dataSlice";
import {CONSTANTS} from "../../utils/constants";

/**
 *
 T: the number of topics in SAIl.json
 M: the number conversations after sentiment, ICT, FCT and topic filtering
 Alpha: 0.05, configurable

 https://docs.google.com/document/d/1wgaGxAKYvLWPVFHhx9LjINRR9Br6gmAv8WWv5foid2U/edit
 */

const ConversationsSelectedForAnnotation = () => {
    const {conversations, topics, ...data} = useSelector(selectData)

    const sentimentScores = conversations.map(i => i["sentiment"])
    const flowComplexities = conversations.map(i => i["flow_complexity"])
    const intentCoverages = conversations.map(i => i["intent_coverage"])
    const topicNum = conversations.map(i => topics[i["topic"]]["coverage"]);
    const minSentimentThreshold = data["selected_sentiment_lower_bound"];
    const maxSentimentThreshold = data["selected_sentiment_upper_bound"];
    const maxFlowComplexity = data["selected_flow_complexity"];
    const maxIntentCoverage = data["selected_intent_coverage"];

    //TODO: alpha?
    const alpha = CONSTANTS.alpha

    const T = data["selected_topics"].length

    const {M} = useMemo(() => {
        const conversations = zip(sentimentScores, flowComplexities, intentCoverages, topicNum);

        // Include those with score === 1.0 when maxSentimentThreshold === 1.0
        const min = Number(minSentimentThreshold);
        const max = Number(maxSentimentThreshold) > 0.99 ? 1.01 : Number(maxSentimentThreshold);
        const conversationsOfC = conversations.filter((conv) => min <= conv[0] && conv[0] < max  //sentiment
            && conv[3] > 0);
        const conversationsOfM = conversationsOfC.filter(conv => conv[1] <= maxFlowComplexity // flow complexity
            && conv[2] <= maxIntentCoverage, // intent coverage
        );

        return {M: conversationsOfM.length, C: conversationsOfC.length};
    }, [flowComplexities, intentCoverages, maxFlowComplexity, maxIntentCoverage, maxSentimentThreshold, minSentimentThreshold, sentimentScores, topicNum]);

    const P = Math.ceil((Math.max(alpha * (M - 10 * T), 0) + 10 * T) * maxIntentCoverage * maxFlowComplexity);

    return (
        <div
            className="u-flex u-flexColumn"
            style={{
                width: 200,
            }}
        >
            <span className="u-text800 u-fontMedium u-textBlue300">
                {formatter.insertThousandSeparators(P)}
            </span>
            <span
                className="u-text200 u-textNeutral80 u-fontMedium u-flexInline u-flexWrap"
                style={{
                    columnGap: '4px',
                }}
            >
                <span>Conversations used for discovering the flows</span>
            </span>
        </div>
    );
};

export default ConversationsSelectedForAnnotation;
