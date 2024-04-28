import React from "react";
import './childConsole.css'; 

const ChildConsole = (text) => {

    return (
        <div className="child-console-main">
            {text}
        </div>
    );
};

export default ChildConsole;