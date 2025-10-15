import React from 'react';
import classNames from 'classnames';

import SentimentBarChart from './SentimentBarChart';
import ConversationChart from './ConversationChart';
import FlowComplexity from './FlowComplexity';
import IntentCoverage from './IntentCoverage';
import Topics from './Topics';
import TotalConversations from './TotalConversations';
import ConversationsWithinSentimentScores from './ConversationsWithinSentimentScores';
import ConversationsSelectedForAnnotation from './ConversationsSelectedForAnnotation';
import ConversationsWithinSelectedTopicsAndSentimentScores from './ConversationsWithinSelectedTopicsAndSentimentScores';

const SentimentAnalysis = () => (
  <div className="u-flex u-overflowHidden u-flexGrow1 u-paddingSmall">
    <div
      className="u-widthFull u-heightFull u-flex u-flexColumn u-alignItemsCenter u-overflowAuto"
      style={{
        rowGap: '16px',
      }}
    >
      <div
        className="u-widthFull u-flex u-flexColumn xl:u-flexRow u-alignItemsCenter u-justifyContentAround u-backgroundWhite u-border u-roundedLarge u-paddingMedium"
        style={{
          gap: '30px 30px',
        }}
      >
        <SentimentBarChart />

        <div
          className="u-flexShrink0 u-flexGrow0 u-flex u-flexRow xl:u-flexColumn"
          style={{
            gap: '30px 30px',
          }}
        >
          <TotalConversations />
          <ConversationsWithinSentimentScores />
          <ConversationsWithinSelectedTopicsAndSentimentScores />
        </div>
      </div>

      <div
        className="u-widthFull u-flex u-flexColumn xl:u-flexRow u-alignItemsCenter u-backgroundWhite u-border u-roundedLarge u-paddingMedium"
        style={{
          gap: '20px 20px',
        }}
      >
        <div
          className={classNames(
            'u-flexShrink1',
            'u-flex u-flexRow',
            'u-flexWrap',
          )}
          style={{
            columnGap: 40,
          }}
        >
          <div
            className={classNames(
              'u-flex u-flexColumn u-alignItemsCenter',
            )}
          >
            <FlowComplexity />
            <IntentCoverage />
          </div>

          <Topics />
        </div>

        <div
          className={classNames(
            'xl:u-flexShrink1 xl:u-flexGrow1 u-flexShrink0 u-flexGrow0',
            'u-widthFull',
            'u-flex u-justifyContentCenter u-alignItemsCenter',
            'u-overflowHidden', // use this to so that the chart gets the visible dimension
          )}
          style={{
            height: 250,
          }}
        >
          <ConversationChart />
        </div>

        <div
          className={classNames(
            'u-flexShrink1',
            'u-flex u-flexColumn u-justifyContentCenter u-alignItemsCenter',
          )}
          style={{
            height: 250,
          }}
        >
          <ConversationsSelectedForAnnotation />
        </div>
      </div>
    </div>
  </div>
);

export default SentimentAnalysis;
