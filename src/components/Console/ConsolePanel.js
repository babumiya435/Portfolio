import React, { useState } from "react";
import ChildConsole from "./ChildConsole/ChildConsole";
import { Container } from "react-bootstrap";
import './consolePanel.css';
import Button from "react-bootstrap/Button";

const ConsolePanel = () => {
    const [isLanguage, setIsLanguage] = useState(false);

    const navigate = (key) => {
        setIsLanguage(key);
    }

    return (
        <section>
            <Container fluid className="resume-section">
                <div className="console-buttons">
                    <div>
                        <Button variant="primary" onClick={navigate}>
                            Programming Languages
                        </Button>
                    </div>
                    <div>
                        <Button variant="primary" onClick={navigate}>
                            JS Frameworks
                        </Button>
                    </div>
                </div>
            </Container>
            <Container fluid className="resume-section">
                <div className="main-console">
                    <div className="child-console">
                        <ChildConsole text="Child 1" code="Code1" />
                         <ChildConsole text="Child 2" code="Code2" />
                    </div>
                    <div className="child-console">
                        <ChildConsole text="Child 3" code="Code3" />
                        <ChildConsole text="Child 4" code="Code4" />
                    </div>
                </div>
            </Container>
        </section>
    );
};

export default ConsolePanel;