import React from "react";
import { Container } from "react-bootstrap";
import Particle from "../Particle";
import { experience } from "../../data/profile";

function Experience() {
  return (
    <Container fluid className="experience-section">
      <Particle />
      <Container>
        <h1 className="project-heading">
          Professional <strong className="purple">Experience</strong>
        </h1>
        <p className="experience-intro">
          11.5 years across <span className="purple">Healthcare</span>,{" "}
          <span className="purple">Telecom</span> and{" "}
          <span className="purple">Banking</span>.
        </p>

        <div className="timeline">
          {experience.map((job) => (
            <div className={`timeline-item${job.current ? " is-current" : ""}`} key={job.company + job.period}>
              <span className="timeline-dot" />
              <div className="timeline-card">
                <div className="timeline-head">
                  <div>
                    <h2 className="timeline-company">{job.company}</h2>
                    <div className="timeline-role">
                      {job.role} · {job.location}
                    </div>
                  </div>
                  <span className="timeline-period">
                    {job.current && <span className="hero-badge-dot" />} {job.period}
                  </span>
                </div>
                <p className="timeline-summary">{job.summary}</p>
                {job.project && (
                  <div className="timeline-project">
                    <span className="purple">Project:</span> {job.project}
                  </div>
                )}
                {job.bullets.length > 0 && (
                  <ul className="timeline-bullets">
                    {job.bullets.map((b) => (
                      <li key={b.label}>
                        <b className="purple">{b.label}:</b> {b.text}
                      </li>
                    ))}
                  </ul>
                )}
                {job.impact && (
                  <div className="timeline-impact">
                    <h4>Selected Impact</h4>
                    <ul>
                      {job.impact.map((i) => (
                        <li key={i}>{i}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </Container>
    </Container>
  );
}

export default Experience;
