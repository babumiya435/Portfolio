import React from "react";
import './childConsole.css';
import { Container } from "react-bootstrap";
import Card from "react-bootstrap/Card";
import CardHeader from "react-bootstrap/esm/CardHeader";

const ChildConsole = (props) => {
    return (
        <section>
            <Container id={'childConsole' + props.text}>
                <CardHeader className="quote-card-view blockquote" id="props.text">
                    {props.text}
                </CardHeader>
                <Card className="quote-card-view">
                    <Card.Body>
                        <blockquote className="blockquote mb-0">
                            <div id="props.code">
                                {props.code}
                            {/* <iframe className="iFrame" src="https://stackblitz.com/edit/angular?embed=1"></iframe> */}
                            </div>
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