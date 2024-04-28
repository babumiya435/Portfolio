import React from "react";
import ChildConsole from "./ChildConsole/ChildConsole";

const ConsolePanel = () => {


    return (
        <div className="main-console">
            <div className="child-console">
                <ChildConsole text="Child 1" />
                <ChildConsole text="Child 2" />
            </div>
            <div className="child-console">
                <ChildConsole text="Child 3" />
                <ChildConsole text="Child 4" />
            </div>
        </div>
    );
};

export default ConsolePanel;