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
            {isToolTipVisible && (<div className={toolTip?.default ? "tooltip": "tooltip-user-likes"}>{toolTip?.text}</div>)}
            {isToolTipVisible && !toolTip?.default && (<div className="tooltip-user">
                <ol className="p-l-12">
                    {toolTip?.users?.map((user, index)=>(
                        <li key={index + "id"}>
                            {user?.name}
                        </li>
                    ))}
                </ol>
            </div>)}
        </div>
    );
};

export default ToolTip;