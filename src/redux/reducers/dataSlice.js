import {createSlice} from '@reduxjs/toolkit'
import zip from "lodash/zip";

export const dataSlice = createSlice({
    name: 'data', initialState: {
        data: {}
    }, reducers: {
        setData: (state, ...rest) => {
            state.data = rest[0].payload
        },
        updateMaxFlowComplexity: (state, ...rest) => {
            state.data = {...(state.data), "selected_flow_complexity": rest[0].payload}
        },
        updateMaxIntentCoverage: (state, ...rest) => {
            state.data = {...(state.data), "selected_intent_coverage": rest[0].payload}
        },
        updateMinSentimentThreshold: (state, ...rest) => {
            state.data = {...(state.data), "selected_sentiment_lower_bound": rest[0].payload,}
        }, updateMaxSentimentThreshold: (state, ...rest) => {
            state.data = {...(state.data), "selected_sentiment_upper_bound": rest[0].payload}
        }
    }
})

export const selectData = state => state.data.data

export const getMOverC = state => {
    const {
            "selected_sentiment_lower_bound": minSentimentThreshold,
            "selected_sentiment_upper_bound": maxSentimentThreshold,
            "selected_flow_complexity": maxFlowComplexity,
            "selected_intent_coverage": maxIntentCoverage,
            "conversations": conv,
            topics
        } = state.data.data, sentimentScores = conv.map(i => i["sentiment"]),
        flowComplexities = conv.map(i => i["flow_complexity"]), intentCoverages = conv.map(i => i["intent_coverage"]),
        topicNum = conv.map(i => topics[i["topic"]]["coverage"]);

    const conversations = zip(sentimentScores, flowComplexities, intentCoverages, topicNum);

    // Include those with score === 1.0 when maxSentimentThreshold === 1.0
    const min = minSentimentThreshold;
    const max = maxSentimentThreshold > 0.99 ? 1.01 : maxSentimentThreshold;

    // Sentiment score and topic
    const conversationsOfC = conversations.filter(conv => true && (min <= conv[0] && conv[0] < max) // sentiment score
        && conv[3] > 0, // topic
    );

    const C = conversationsOfC.length;

    if (C === 0) {
        // Fix the current point to 0 (M / 0 = NaN)
        return 0;
    }

    // flow complexity and intent coverage
    const M = conversationsOfC
        .filter(conv => (conv[1] <= maxFlowComplexity) && (conv[2] <= maxIntentCoverage)).length;

    return M / C;
};

export const getShouldRender = state => Object.keys(state.data.data).length !== 0 ?? false;

export const getNumberOfConversationsWithinSentimentScores = state => {
    const {
        conversations,
        "selected_sentiment_lower_bound": minSentimentThreshold,
        "selected_sentiment_upper_bound": maxSentimentThreshold
    } = state.data.data

    // Include those with score === 1.0 when maxSentimentThreshold === 1.0
    const min = minSentimentThreshold;
    const max = maxSentimentThreshold > .99 ? 1.1 : maxSentimentThreshold;

    return conversations.filter(i => min <= i["sentiment"] && i["sentiment"] < max).length;
};

export const getNumberOfConversationsWithinSelectedTopicsAndSentimentScores = state => {
    const {
        "conversations": conv,
        "selected_sentiment_lower_bound": minSentimentThreshold,
        "selected_sentiment_upper_bound": maxSentimentThreshold,
        "selected_topics": selected_topic,
    } = state.data.data

    // Include those with score === 1.0 when maxSentimentThreshold === 1.0
    const min = minSentimentThreshold;
    const max = maxSentimentThreshold > 0.99 ? 1.01 : maxSentimentThreshold;

    return conv.filter(i => {
        return i["sentiment"] >= min && i["sentiment"] < max && selected_topic.some(j => i["topic"] === j)
    }).length;
};

export const {
    setData, updateMaxFlowComplexity, updateMaxIntentCoverage, updateMinSentimentThreshold, updateMaxSentimentThreshold
} = dataSlice.actions

export default dataSlice.reducer