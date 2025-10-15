import React from 'react';
import {useSelector} from 'react-redux';
import {formatter} from "../../utils/functions";

const TotalConversations = () => {
    const total = useSelector(state => state.data.data.conversation_counts);

    return (
        <div
            className="u-flex u-flexColumn"
            style={{
                width: 180,
            }}
        >
            <span className="u-text800 u-fontMedium u-textGray">{formatter.insertThousandSeparators(total)}</span>
            <span className="u-text200 u-fontMedium u-textNeutral80">TOTAL CONVERSATIONS</span>
        </div>
    );
};

export default TotalConversations;
