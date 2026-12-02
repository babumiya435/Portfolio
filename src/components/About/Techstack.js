import React from "react";
import { Col, Row } from "react-bootstrap";
import {
  SiAngular,
  SiReact,
  SiTypescript,
  SiJavascript,
  SiNodedotjs,
  SiGraphql,
  SiRust,
  SiDocker,
  SiKubernetes,
  SiAmazonaws,
} from "react-icons/si";

const icons = [
  [SiAngular, "Angular"],
  [SiReact, "React"],
  [SiTypescript, "TypeScript"],
  [SiJavascript, "JavaScript"],
  [SiNodedotjs, "Node.js"],
  [SiGraphql, "GraphQL"],
  [SiRust, "Rust"],
  [SiDocker, "Docker"],
  [SiKubernetes, "Kubernetes"],
  [SiAmazonaws, "AWS"],
];

function Techstack() {
  return (
    <Row style={{ justifyContent: "center", paddingBottom: "50px" }}>
      {icons.map(([Icon, label]) => (
        <Col xs={4} md={2} className="tech-icons" key={label} title={label}>
          <Icon />
          <span className="tech-label">{label}</span>
        </Col>
      ))}
    </Row>
  );
}

export default Techstack;
