import { SentimentAnalysis } from 'constants/action';

export const updateMinSentimentThreshold = value => ({
  type: SentimentAnalysis.UPDATE_MIN_SENTIMENT_THRESHOLD,
  payload: value,
});

export const updateMaxSentimentThreshold = value => ({
  type: SentimentAnalysis.UPDATE_MAX_SENTIMENT_THRESHOLD,
  payload: value,
});

export const updateMaxFlowComplexity = value => ({
  type: SentimentAnalysis.UPDATE_MAX_FLOW_COMPLEXITY,
  payload: value,
});

export const updateMaxIntentCoverage = value => ({
  type: SentimentAnalysis.UPDATE_MAX_INTENT_COVERAGE,
  payload: value,
});
