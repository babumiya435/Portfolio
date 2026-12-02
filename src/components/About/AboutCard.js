import React from "react";
import Card from "react-bootstrap/Card";
import { profile, awards, education, certifications } from "../../data/profile";
import { FaAward, FaGraduationCap, FaCertificate } from "react-icons/fa";

function AboutCard() {
  return (
    <Card className="quote-card-view about-card">
      <Card.Body>
        <div className="about-summary">
          {profile.summary.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>

        <div className="about-grid">
          <div className="about-block">
            <h4><FaAward /> Awards &amp; Recognition</h4>
            <ul>
              {awards.map((a) => (
                <li key={a.title}>
                  <b className="purple">{a.title}</b> — {a.org}
                  {a.when ? ` · ${a.when}` : ""}
                </li>
              ))}
            </ul>
          </div>
          <div className="about-block">
            <h4><FaGraduationCap /> Education</h4>
            <ul>
              {education.map((e) => (
                <li key={e.title}>
                  <b className="purple">{e.title}</b>
                  <br />
                  {e.org} · {e.when} · {e.score}
                </li>
              ))}
            </ul>
          </div>
          <div className="about-block">
            <h4><FaCertificate /> Certifications</h4>
            <ul>
              {certifications.map((c) => (
                <li key={c}><b className="purple">{c}</b></li>
              ))}
            </ul>
          </div>
        </div>

        <p className="blockquote-text">"The best way to learn something is to build something"</p>
        <footer className="blockquote-footer">Myself</footer>
      </Card.Body>
    </Card>
  );
}

export default AboutCard;
