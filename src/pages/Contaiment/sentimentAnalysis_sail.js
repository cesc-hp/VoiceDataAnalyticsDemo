import produce from 'immer';
import zip from 'lodash/zip';

import { SAILStep, OnboardingFlow } from 'constants/common';
import { SentimentAnalysis, UserAction } from 'constants/action';

const INITIAL_STATE = {
  sentimentScores: [],
  flowComplexities: [],
  intentCoverages: [],
  topicNum: [],
  minSentimentThreshold: 0.2,
  maxSentimentThreshold: 0.3,
  maxFlowComplexity: 0.3,
  maxIntentCoverage: 0.3,
  alpha: 0.05,
  mOverC: 0,
};

const calculateMOverC = (thisState) => {
  const {
    sentimentScores, flowComplexities, intentCoverages, topicNum,
    minSentimentThreshold, maxSentimentThreshold, maxFlowComplexity, maxIntentCoverage,
  } = thisState;
  const conversations = zip(sentimentScores, flowComplexities, intentCoverages, topicNum);

  // Include those with score === 1.0 when maxSentimentThreshold === 1.0
  const min = minSentimentThreshold;
  const max = maxSentimentThreshold > 0.99 ? 1.01 : maxSentimentThreshold;

  // Sentiment score and topic
  const conversationsOfC = conversations.filter(conv => true
      && (min <= conv[0] && conv[0] < max) // sentiment score
      && conv[3] > 0, // topic
  );

  const C = conversationsOfC.length;

  if (C === 0) {
    // Fix the current point to 0 (M / 0 = NaN)
    return 0;
  }

  // flow complexity and intent coverage
  const M = conversationsOfC
    .filter(conv => (conv[1] <= maxFlowComplexity) && (conv[2] <= maxIntentCoverage))
    .length;

  return M / C;
};

export const fromObjectToJson = state => ({
  conversationSelection: {
    sentimentThreshold: [state.minSentimentThreshold, state.maxSentimentThreshold],
    maxFlowComplexity: state.maxFlowComplexity,
    maxIntentCoverage: state.maxIntentCoverage,
  },
});

export default (state = INITIAL_STATE, action) => {
  switch (action.type) {
    case UserAction.GET_INFO_SUCCESS: {
      const { step, flow } = action.payload.onboarding;

      if (
        step !== SAILStep.CONVERSATION_SELECTION3A
        || ![OnboardingFlow.ZENDESK_OLD, OnboardingFlow.ZENDESK_NEW].includes(flow)
      ) {
        return state;
      }

      const { sail, modelConfig } = action.payload?.onboarding.data;

      return produce(state, (draft) => {
        const { conversationAnnotation } = sail;
        const { sentimentThreshold, maxFlowComplexity, maxIntentCoverage } = conversationAnnotation.conversationSelection;

        draft.sentimentScores = conversationAnnotation.sentimentScores;
        draft.flowComplexities = conversationAnnotation.flowComplexities;
        draft.intentCoverages = conversationAnnotation.intentCoverages;
        draft.topicNum = conversationAnnotation.topicNum;

        draft.minSentimentThreshold = Math.max(sentimentThreshold[0], -1);
        draft.maxSentimentThreshold = Math.min(sentimentThreshold[1], 1);

        draft.maxFlowComplexity = maxFlowComplexity;
        draft.maxIntentCoverage = maxIntentCoverage;

        if (modelConfig?.steps?.conversation?.sentimentCoefficient) {
          draft.alpha = modelConfig.steps.conversation.sentimentCoefficient;
        }

        draft.mOverC = calculateMOverC(draft);
      });
    }

    case SentimentAnalysis.UPDATE_MIN_SENTIMENT_THRESHOLD: {
      return produce(state, (draft) => {
        draft.minSentimentThreshold = action.payload;
        draft.mOverC = calculateMOverC(draft);
      });
    }

    case SentimentAnalysis.UPDATE_MAX_SENTIMENT_THRESHOLD: {
      return produce(state, (draft) => {
        draft.maxSentimentThreshold = action.payload;
        draft.mOverC = calculateMOverC(draft);
      });
    }

    case SentimentAnalysis.UPDATE_MAX_FLOW_COMPLEXITY: {
      return produce(state, (draft) => {
        draft.maxFlowComplexity = action.payload;
        draft.mOverC = calculateMOverC(draft);
      });
    }

    case SentimentAnalysis.UPDATE_MAX_INTENT_COVERAGE: {
      return produce(state, (draft) => {
        draft.maxIntentCoverage = action.payload;
        draft.mOverC = calculateMOverC(draft);
      });
    }

    default:
      return state;
  }
};

const getSentimentAnalysis = globalState => globalState.storiesAILite.sentimentAnalysis;

export const getTotalConversations = state => getSentimentAnalysis(state).sentimentScores.length;

export const getNumberOfConversationsWithinSentimentScores = (state) => {
  const { sentimentScores, minSentimentThreshold, maxSentimentThreshold } = getSentimentAnalysis(state);

  // Include those with score === 1.0 when maxSentimentThreshold === 1.0
  const min = minSentimentThreshold;
  const max = maxSentimentThreshold > 0.99 ? 1.1 : maxSentimentThreshold;

  const number = sentimentScores.reduce(
    (count, score) => count + (min <= score && score < max),
    0,
  );

  return number;
};

export const getNumberOfConversationsWithinSelectedTopicsAndSentimentScores = (state) => {
  const { sentimentScores, topicNum, minSentimentThreshold, maxSentimentThreshold } = getSentimentAnalysis(state);

  const conversations = zip(sentimentScores, topicNum);

  // Include those with score === 1.0 when maxSentimentThreshold === 1.0
  const min = minSentimentThreshold;
  const max = maxSentimentThreshold > 0.99 ? 1.01 : maxSentimentThreshold;

  return conversations.filter(conv => true
    && (min <= conv[0] && conv[0] < max) // sentiment score
    && conv[1] > 0, // topic must be > 0
  ).length;
};

export const getMOverC = (state) => {
  const { mOverC } = getSentimentAnalysis(state);

  return mOverC;
};
