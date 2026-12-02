import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import myImg from "../../Assets/my-pics/moba0222.jpg";
import Tilt from "react-parallax-tilt";
import {
  AiFillGithub,
  AiFillInstagram,
} from "react-icons/ai";
import { FaLinkedinIn } from "react-icons/fa";
import { FaSquareThreads } from "react-icons/fa6";
import { FaXTwitter } from "react-icons/fa6";
import { FaYoutube } from "react-icons/fa";

function Home2() {
  return (
    <Container fluid className="home-about-section" id="about">
      <Container>
        <Row>
          <Col md={8} className="home-about-description">
            <h1 style={{ fontSize: "2.6em" }}>
              LET ME <span className="purple"> INTRODUCE </span> MYSELF
            </h1>
            <p className="home-about-body">
              I'm a <b className="purple">Technical Lead / Staff Software Engineer</b> with{" "}
              <b className="purple">11.5 years</b> of experience building and modernizing
              enterprise-scale applications across{" "}
              <b className="purple">Telecom, Healthcare and Banking</b>.
              <br />
              <br />
              Today I drive frontend platform architecture at <b className="purple">ModMed</b>,
              moving a healthcare EHR platform used by{" "}
              <b className="purple">90,000+ providers and 2.5M+ patients</b> toward
              Angular microfrontends (Module Federation) and GraphQL Federation
              microservices.
              <br />
              <br />
              My toolkit: <b className="purple">Angular, React, TypeScript, Node.js, GraphQL Federation, Hive Gateway</b>{" "}
              — plus an <b className="purple">Anthropic Certified Engineer</b> approach to
              AI-assisted engineering that improves productivity and code quality.
              <br />
              <br />
              I care about architecture decisions that last, shared platform capabilities,
              mentoring engineers, and shipping reliable software.
            </p>
          </Col>
          <Col md={4} className="myAvtar">
            <Tilt className="anime">
              <img src={myImg} height={300} width={300} className="img-fluid my-pic-mt" alt="avatar" />
            </Tilt>
          </Col>
        </Row>
        <Row>
          <Col md={12} className="home-about-social">
            <h1>FIND ME ON</h1>
            <p>
              Feel free to <span className="purple">connect </span>with me
            </p>
            <ul className="home-about-social-links">
              <li className="social-icons">
                <a
                  href="https://www.linkedin.com/in/babu-miya-mohammad/"
                  target="_blank"
                  rel="noreferrer"
                  className="icon-colour  home-social-icons"
                >
                  <FaLinkedinIn />
                </a>
              </li>
              <li className="social-icons">
                <a
                  href="https://github.com/babumiya435"
                  target="_blank"
                  rel="noreferrer"
                  className="icon-colour  home-social-icons"
                >
                  <AiFillGithub />
                </a>
              </li>
              <li className="social-icons">
                <a
                  href="https://www.youtube.com/channel/UCdmJ52LdmWRHCQN0h2rs4tA"
                  target="_blank"
                  rel="noreferrer"
                  className="icon-colour  home-social-icons"
                >
                  <FaYoutube />
                </a>
              </li>
              <li className="social-icons">
                <a
                  href="https://www.instagram.com/iam_sameer_md_"
                  target="_blank"
                  rel="noreferrer"
                  className="icon-colour home-social-icons"
                >
                  <AiFillInstagram />
                </a>
              </li>
              <li className="social-icons">
                <a
                  href="https://twitter.com/babumiyatcs"
                  target="_blank"
                  rel="noreferrer"
                  className="icon-colour  home-social-icons"
                >
                  <FaXTwitter />
                </a>
              </li>
              <li className="social-icons">
                <a
                  href="https://www.threads.net/@iam_sameer_md_"
                  target="_blank"
                  rel="noreferrer"
                  className="icon-colour  home-social-icons"
                >
                  <FaSquareThreads />
                </a>
              </li>
            </ul>
          </Col>
        </Row>
      </Container>
    </Container>
  );
}
export default Home2;
