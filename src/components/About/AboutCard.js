import React from "react";
import Card from "react-bootstrap/Card";
import { ImPointRight } from "react-icons/im";

function AboutCard() {
  return (
    <Card className="quote-card-view">
      <Card.Body>
        <blockquote className="blockquote mb-0">
          <p style={{ textAlign: "left" }}>
            Hi Everyone, I am <b className="purple"> BABU MIYA MOHAMMAD </b>
            from <b className="purple"> Hyderabad, India.</b>

            <br /> I'm a Senior Software Engineer with over 8.8 years of IT experience, currently working at Netcracker Technology in Hyderabad, India.
            <br /> I have experience working in Front End development.

            <br /> <br /> During my software engineering career, I have worked with multiple programming languages, libraries, frameworks and technologies such as <b className="purple">JavaScript, TypeScript, Python, Angular, React, Next.js, NgRx, Redux, GraphQL, Node.js, Express.js</b>.

            <br /><br /> Current Role Responsibilities :
            <br /> &nbsp;&nbsp;&nbsp;•	Developed frontend flows using Angular, React JS, and Typescript for admin and e-commerce applications for Du Telecom, Dubai. Increased frontend efficiency <b className="purple">by 25%</b>  through refined code structures and improved UI/UX design.
            <br /> &nbsp;&nbsp;&nbsp;•	Reduced code complexity and improved maintainability by refactoring legacy Angular codebases, resulting in <b className="purple">20 % decrease </b>in technical debt.
            <br /> &nbsp;&nbsp;&nbsp;•	Boosted application efficiency by incorporating <b className="purple">NgRx, Redux</b> for state management and streamlining component re-rendering, leading to increase in overall performance.
            <br /> &nbsp;&nbsp;&nbsp;•	<b className="purple">Led agile development sprints</b>, coordinating tasks among team members.
            <br /> &nbsp;&nbsp;&nbsp;•	Mentored junior developers, increasing Angular development efficiency through <b className="purple">best practice guidance, fostering a collaborative team culture</b>.
            <br /> 
            <br /> I earned my B.Tech degree in ECE in 2014 with a <b className="purple">CGPA of 8.5</b>, <b className="purple">ranked 1st</b> in my class.
            <br /> I have achieved the following technical certifications: <b className="purple">NCFM</b> and <b className="purple">CP-BAT</b>.
            <br /> I have received the following rewards from my current organization:
            <br /> &nbsp;&nbsp;&nbsp;•	<b className="purple">Above and Beyond</b> – June23
            <br /> &nbsp;&nbsp;&nbsp;•	<b className="purple">Above and Beyond</b> – August23
            <br /> &nbsp;&nbsp;&nbsp;•	<b className="purple">Team Award – Ace Team</b> – March24
            <br /> &nbsp;&nbsp;&nbsp;•	<b className="purple">Above and Beyond</b> – May24
            <br /> 
            <br /> My interests range from UI development and full-stack development, and I'm always eager to explore new technological horizons.
            <br /><br /> Some Product Ideas in My Bucket Currently:
            <br /> &nbsp;&nbsp;&nbsp;•	<b className="purple">Tech Blogs</b> (DSA, System Design, JavaScript, TypeScript, Python, Angular, React, Next.js, GraphQL, Node.js, Express.js)
            <br /> &nbsp;&nbsp;&nbsp;•	<b className="purple">My - J.A.R.V.I.S</b>
            <br /> &nbsp;&nbsp;&nbsp;•	<b className="purple">Digital Resume</b>
            <br /> 
            <br /> Check out my <b className="purple">portfolio</b> website for my technical expertise and career information : <a className="link" href="https://babumiya.vercel.app/home" target="_blank">https://babumiya.vercel.app/home</a>
            <br /> Checkout my <b className="purple">Github</b> repositories to prepare for tech interviews: <a className="link" href="https://babumiya.vercel.app/home" target="_blank">https://github.com/babumiya435</a>
            <br /> <br />Apart from coding, some other activities I love to do :
          </p>
          {/* <p style={{ textAlign: "left" }}>
            Hi Everyone, I am <b className="purple"> BABU MIYA MOHAMMAD </b>
            from <b className="purple"> Hyderabad, India.</b>
            <br /> I am currently working as a <b className="purple">UI Team Lead</b> in a product-based company located in Hyderabad.<br />
            <br />
            Responsibilities in Current Role as Senior Software Engineer and  UI Team Lead :
            <br />
            <b className="purple">Functional UI Development and defect fixing:</b><br />
            &nbsp;&nbsp;&nbsp;- As a Senior Software Engineer, I am responsible for developing frontend Functional UI flows using Angular, React JS and Typescript for both the admin and e-commerce applications of "Du telecom” Dubai client and Fixing defects that arise in the development process.<br />

            <b className="purple">Managing Offshore Team:</b><br />
            &nbsp;&nbsp;&nbsp;- Oversight and management of the offshore development team.<br />

            <b className="purple">Task Distribution:</b><br />
            &nbsp;&nbsp;- Creation and distribution of development and defect - related tasks among the team based on development stories / releases.<br />

            <b className="purple">Development Activities:</b><br />
            &nbsp;&nbsp;&nbsp;- Involvement in defect fixing and development activities.<br />

            <b className="purple">Mentoring Junior Developers:</b><br />
            &nbsp;&nbsp;&nbsp;- Providing guidance and mentoring to junior developers within the team.<br />

            <b className="purple">Story Discussions:</b><br />
            &nbsp;&nbsp;&nbsp;- Active participation in development story discussions.<br />

            <b className="purple">Issue Resolution:</b><br />
            &nbsp;&nbsp;&nbsp;- Resolution of development blocker issues by coordinating with different modules/component teams of the project.
            <br />
            <br />
            Some Product Ideas in My Bucket Currently:<br />
            <i>
              <b className="purple">Tech Blogs, Health Jarvis, Improve Me and Digital Resume.</b>
            </i>
            <br />
            <br />
            Apart from coding, some other activities I love to do :
          </p> */}
          
          <ul>
            <li className="about-activity">
              <ImPointRight /> <b className="purple">Drafting and Implementing Ideas</b>
            </li>
            <li className="about-activity">
              <ImPointRight /> <b className="purple">Writing Tech Blogs & DSA related topics</b>
            </li>
            <li className="about-activity">
              <ImPointRight /> <b className="purple">Creating Youtube Tech Videos</b>
            </li>
          </ul>

          <div>
            <p className="blockquote-text">
              "Stay Hungry Stay Foolish"{" "}
            </p>
            <footer className="blockquote-footer">Steve Jobs</footer>

            <p className="blockquote-text">
              "The best way to learn something is to build something"{" "}
            </p>
            <footer className="blockquote-footer">My self</footer>
          </div>
        </blockquote>
      </Card.Body>
    </Card>
  );
}

export default AboutCard;
