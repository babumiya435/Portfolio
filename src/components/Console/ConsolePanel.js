import React, { useState } from "react";
import ChildConsole from "./ChildConsole/ChildConsole";
import { Container } from "react-bootstrap";
import './consolePanel.css';
import Button from "react-bootstrap/Button";
import {LANGUAGES, LanguagesMap} from "../../Constants/console-constants";

const ConsolePanel = () => {
    const [isLanguage, setIsLanguage] = useState('language');

    const navigateToLanguage = () => {
        setIsLanguage('language');
    }

    const navigateToFramework = () => {
        setIsLanguage('framework');
    }

    return (
        <section>
            <Container fluid className="resume-section">
                <div className="console-buttons">
                    <div>
                        <Button variant="primary" onClick={navigateToLanguage}>
                            Programming Languages
                        </Button>
                    </div>
                    <div>
                        <Button variant="primary" onClick={navigateToFramework}>
                            JS Frameworks
                        </Button>
                    </div>
                </div>
            </Container>
            <Container>
                <div className="main-console">
                    <div className="child-console">
                        <ChildConsole text={LANGUAGES.JAVASCRIPT} code={LanguagesMap.get(LANGUAGES.JAVASCRIPT)} />
                        {/* <ChildConsole text="Child 3" code="Code3" /> */}
                    </div>
                    {/* <div className="child-console">
                        <ChildConsole text="Child 3" code="Code3" />
                        <ChildConsole text="Child 4" code="Code4" />
                    </div> */}
                </div>
            </Container>
        </section>
    );
};

export default ConsolePanel;