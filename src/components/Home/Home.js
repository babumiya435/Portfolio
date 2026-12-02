import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";
import { AiOutlineDownload } from "react-icons/ai";
import { FaMapMarkerAlt, FaEnvelope } from "react-icons/fa";
import homeLogo from "../../Assets/home-main.svg";
import Particle from "../Particle";
import Home2 from "./Home2";
import Type from "./Type";
import { profile, stats } from "../../data/profile";
import resumePdf from "../../Assets/Resume/MohammadBabuMiyaResume_Dec_2026.pdf";

function Home() {
  return (
    <section>
      <Container fluid className="home-section" id="home">
        <Particle />
        <Container className="home-content">
          <Row className="align-items-center">
            <Col md={7} className="home-header">
              <span className="hero-badge">
                <span className="hero-badge-dot" /> Staff Software Engineer @ ModMed
              </span>
              <h1 className="heading hero-greeting">
                Hi There!{" "}
                <span className="wave" role="img" aria-label="wave">
                  👋🏻
                </span>
              </h1>
              <h1 className="heading-name">
                I'M
                <strong className="main-name"> {profile.name.toUpperCase()} </strong>
              </h1>
              <div className="hero-type">
                <Type />
              </div>
              <p className="hero-tagline">{profile.tagline}</p>
              <div className="hero-meta">
                <span><FaMapMarkerAlt /> {profile.location}</span>
                <a href={`mailto:${profile.email}`}><FaEnvelope /> {profile.email}</a>
              </div>
              <div className="hero-cta">
                <Link to="/experience" className="btn btn-primary hero-btn">
                  View Experience
                </Link>
                <a
                  href={resumePdf}
                  download="MohammadBabuMiyaResume_Dec_2026.pdf"
                  className="btn hero-btn hero-btn-ghost"
                >
                  <AiOutlineDownload /> Download Resume
                </a>
              </div>
            </Col>

            <Col md={5} style={{ paddingBottom: 20 }}>
              <img
                src={homeLogo}
                alt="home pic"
                className="img-fluid"
                style={{ maxHeight: "450px" }}
              />
            </Col>
          </Row>
          <Row className="stats-row">
            {stats.map((s) => (
              <Col xs={6} md={3} key={s.label}>
                <div className="stat-card">
                  <div className="stat-value">{s.value}</div>
                  <div className="stat-label">{s.label}</div>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </Container>
      <Home2 />
    </section>
  );
}

export default Home;
