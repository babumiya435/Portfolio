import React from "react";
import './childConsole.css';
import { Container } from "react-bootstrap";
import Card from "react-bootstrap/Card";

// const ChildConsole = (text) => {
function ChildConsole(text) {
    return (
        <section>
            <Container fluid className="resume-section" id="childConsole">
                <Card className="quote-card-view">
                    <Card.Body>
                        <blockquote className="blockquote mb-0">
                            <p>Test</p>
                        </blockquote>
                    </Card.Body>
                </Card>
                {/* <div className="child-console-main">
                    {text}
                    test
                </div> */}
            </Container>
        </section>


    );
};

export default ChildConsole;