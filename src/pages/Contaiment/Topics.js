import React from 'react';
import {shallowEqual, useSelector} from 'react-redux';
import {Badge} from '@ahaui/react';

const Topics = () => {
    const topics = useSelector((state) => {
        const topicMap = state.data.data.topics;

        return Object.keys(topicMap).map((topicId, index) => ({
            id: index,
            name: topicId,
        }));
    }, shallowEqual);

    return (
        <div
            className="u-flex u-flexColumn"
            style={{
                width: 300,
            }}
        >
            <div className="u-text200 u-fontMedium u-textNeutral80 u-marginBottomExtraSmall">TOPICS SELECTED</div>
            {topics.length > 0
                ? (
                    <div
                        className="u-flex u-flexWrap"
                        style={{
                            gap: '8px 8px',
                        }}
                    >
                        {topics.map(topic => (
                            <Badge className="u-textTruncate" key={topic.id}
                                   variant="primary_subtle">{topic.name}</Badge>
                        ))}
                    </div>
                )
                : (
                    <span className="u-text200">No topics selected</span>
                )
            }
        </div>
    );
};

export default Topics;
