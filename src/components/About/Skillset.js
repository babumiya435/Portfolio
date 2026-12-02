import React from "react";
import { Row, Col } from "react-bootstrap";
import { skills } from "../../data/profile";

function Skillset() {
  return (
    <Row className="skillset-row">
      {skills.map((group) => (
        <Col md={6} key={group.title} className="skillset-col">
          <div className="skill-card">
            <h3 className="skill-title">{group.title}</h3>
            <div className="chip-wrap">
              {group.items.map((item) => (
                <span className="chip" key={item}>{item}</span>
              ))}
            </div>
          </div>
        </Col>
      ))}
    </Row>
  );
}

export default Skillset;
