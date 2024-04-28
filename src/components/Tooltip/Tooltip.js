import React, { useState } from "react";
import './toolTip.css'; // Import CSS for styling


const ToolTip = ({ toolTipText, children }) => {
    const [isToolTipVisible, setToolTipVisible] = useState(true);

    const showToolTip = () => {
        setToolTipVisible(true);
    }
    const hideToolTip = () => {
        setToolTipVisible(false);
    }

    return (
        <div className="tooltip-container">
            <div className="tooltip-trigger"
                onMouseEnter={showToolTip}
                onMouseLeave={hideToolTip}>
                {children}
            </div>
            {isToolTipVisible && <div className="tooltip">{toolTipText}</div>}
        </div>
    );
};

export default ToolTip;