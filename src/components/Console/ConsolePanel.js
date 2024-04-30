import React, { useState } from "react";
import ChildConsole from "./ChildConsole/ChildConsole";
import { Container } from "react-bootstrap";
import './consolePanel.css';
import Button from "react-bootstrap/Button";
import { LANGUAGES, LanguagesMap, UI_FRAMEWORKS, UIFrameworksMap } from "../../Constants/console-constants";

const ConsolePanel = () => {
    const [code, setCode] = useState('language');

    const navigateToLanguage = () => {
        setCode('language');
    }

    const navigateToFramework = () => {
        setCode('framework');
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
                    {code === "language" ? (<div className="child-console">
                        <ChildConsole text={LANGUAGES.JAVASCRIPT} code={LanguagesMap.get(LANGUAGES.JAVASCRIPT)} />
                        {/* <ChildConsole text="Child 3" code="Code3" /> */}
                    </div>) : (<div className="child-console">
                        <ChildConsole text={UI_FRAMEWORKS.NATIVEJS} code={UIFrameworksMap.get(UI_FRAMEWORKS.NATIVEJS)} />
                        {/* <ChildConsole text="Child 3" code="Code3" /> */}
                    </div>)}
                </div>
            </Container>
        </section>
    );
};

export default ConsolePanel;