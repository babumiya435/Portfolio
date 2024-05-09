import React, { useState } from "react";
import './toolTip.css'; // Import CSS for styling


const ToolTip = ({ toolTip, children }) => {
    const [isToolTipVisible, setToolTipVisible] = useState(toolTip?.default);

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
            {isToolTipVisible && <div className="tooltip">{toolTip?.text}</div>}
        </div>
    );
};

export default ToolTip;