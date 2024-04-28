import React from "react";
import ChildConsole from "./ChildConsole/ChildConsole";
import { Container } from "react-bootstrap";
import './consolePanel.css';

// const ConsolePanel = () => {
function ConsolePanel() {
    return (
        <section>
            {/* <Container fluid className="home-section" id="consolePanel"> */}
            <Container fluid className="resume-section">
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
            </Container>
        </section>
    );
};

export default ConsolePanel;