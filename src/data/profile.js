// Single source of truth for portfolio content.
// Derived from MohammadBabuMiyaResume_Dec_2026.pdf — edit here, not in components.

export const profile = {
  name: "Mohammad Babu Miya",
  location: "Hyderabad, India",
  email: "mohammadbabumiya2026@gmail.com",
  roles: [
    "Technical Architect",
    "Staff Software Engineer",
    "Full Stack Engineer",
    "Platform Engineering",
    "Microfrontend & GraphQL Federation",
  ],
  tagline:
    "11.5 years designing, modernizing and scaling enterprise applications across Telecom, Healthcare and Banking.",
  summary: [
    "Technical Lead / Staff Software Engineer with 11.5 years of experience designing, developing, modernizing, and supporting enterprise-scale applications across Telecom, Healthcare, and Banking domains. Strong expertise in Angular, React.js, JavaScript, TypeScript, Node.js, Express.js, GraphQL Federation, Hive Gateway, REST APIs, and scalable application architecture.",
    "Experienced in enterprise application modernization, microservices and microfrontend architecture, API integrations, performance optimization, CI/CD, cloud-native technologies, and technical leadership across multiple engineering teams. Telecom experience at Netcracker across DU Telecom, Rakuten Mobile, and T-Mobile projects.",
    "Proven ability to drive architectural decisions, evaluate technology solutions, establish engineering standards, mentor engineers, collaborate with stakeholders, and deliver reliable, maintainable, and scalable applications. Anthropic Certified Engineer with experience leveraging AI-assisted engineering to improve development productivity and software quality.",
  ],
};

export const stats = [
  { value: "11.5+", label: "Years of experience" },
  { value: "90K+", label: "Providers on the platform" },
  { value: "2.5M+", label: "Patients served" },
  { value: "9", label: "Awards & recognitions" },
];

export const skills = [
  {
    title: "Programming Languages",
    items: ["JavaScript", "TypeScript", "Rust", "GraphQL", "SQL"],
  },
  {
    title: "Frontend Development",
    items: [
      "React",
      "React Hooks",
      "Context API",
      "Angular 15–17+",
      "RxJS",
      "NgRx",
      "Apollo Client GraphQL",
      "Responsive UI",
      "Reusable Component Architecture",
    ],
  },
  {
    title: "Backend Development",
    items: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "GraphQL",
      "GraphQL Federation",
      "Hive Gateway",
      "Rate limit plugin",
      "API integration",
      "Asynchronous JavaScript",
      "Server-Side Application Design",
    ],
  },
  {
    title: "Architecture & Design",
    items: [
      "Full-Stack Architecture",
      "Solution Design",
      "Microservices",
      "Microfrontends",
      "Module Federation",
      "Distributed Application Design",
      "API Design",
      "Cloud-Native Applications",
      "Enterprise Design Systems",
      "Architecture Reviews",
    ],
  },
  {
    title: "Cloud & Containers",
    items: ["AWS Lambda", "EC2", "S3", "Docker", "Kubernetes", "OpenShift"],
  },
  {
    title: "DevOps & Reliability",
    items: [
      "CI/CD",
      "Jenkins",
      "GitHub Actions",
      "Automated testing",
      "Jest",
      "Karma",
      "Datadog",
      "Performance optimization",
      "Production troubleshooting",
      "Observability",
    ],
  },
  {
    title: "Engineering Leadership",
    items: [
      "Technical Roadmaps",
      "Architecture Reviews",
      "Cross-Team Technical Direction",
      "Mentoring",
      "Engineering Standards",
      "Technical Debt Reduction",
      "Agile Delivery",
    ],
  },
  {
    title: "AI-Assisted Engineering",
    items: [
      "Anthropic Certified Engineer",
      "AI-assisted development",
      "Code review & evaluation of generated code",
    ],
  },
];

export const experience = [
  {
    company: "ModMed",
    location: "Hyderabad",
    role: "Staff Software Engineer",
    period: "July 2025 – Present",
    current: true,
    summary:
      "Contributing to the modernization of an enterprise healthcare EHR platform serving 90,000+ providers and 2.5 million+ patients. Focused on frontend platform architecture, cloud-native application modernization, reusable engineering capabilities, and technical direction across teams.",
    project: "Cloud Foundational Services & Application Modernization",
    bullets: [
      {
        label: "Platform Architecture",
        text: "Drive frontend architecture and modernization initiatives across Angular and React applications, establishing reusable platform capabilities and consistent engineering practices.",
      },
      {
        label: "Full-Stack Engineering",
        text: "Work across TypeScript, JavaScript, React, Angular (17+), Node.js (18+) and GraphQL Federation integrations to support scalable enterprise applications and cross-layer technical decisions.",
      },
      {
        label: "Microfrontend & Microservices Architecture",
        text: "Contribute to the migration of legacy applications toward Angular-based microfrontends using Module Federation, and microservices using GraphQL Federation, enabling modular application ownership and more independent delivery.",
      },
      {
        label: "Technical Direction",
        text: "Lead technical discussions, architecture decisions, and proof-of-concept implementations to evaluate modernization strategies, improve maintainability, and reduce long-term technical debt.",
      },
      {
        label: "Cross-Team Leadership",
        text: "Coordinate engineering initiatives across platform and product teams, mentor engineers, and promote reusable components, shared libraries, and standardized development practices.",
      },
      {
        label: "Performance Engineering",
        text: "Identify frontend performance bottlenecks, optimize application rendering and integration flows, and improve application responsiveness and reliability.",
      },
      {
        label: "Production Readiness",
        text: "Support engineering quality through code reviews, testing practices, release coordination, troubleshooting, and observability-driven investigation of application issues.",
      },
      {
        label: "Engineering Excellence",
        text: "Received two Engineering Excellence Awards for architectural and engineering contributions.",
      },
    ],
    impact: [
      "Supported large-scale modernization of a healthcare platform serving 90K+ providers and 2.5M+ patients.",
      "Improved consistency and reuse across frontend platform capabilities.",
      "Advanced migration strategies for legacy applications and established patterns for scalable module ownership.",
    ],
  },
  {
    company: "Netcracker Technology",
    location: "Hyderabad",
    role: "Senior Software Engineer 2",
    period: "Feb 2022 – July 2025",
    summary:
      "Worked on enterprise telecom platforms and digital application initiatives associated with DU Telecom, Rakuten Mobile, and T-Mobile, contributing to application engineering, modernization, technical problem-solving, reliability, and performance improvements.",
    project: "DU Telecom | Rakuten Mobile | T-Mobile",
    bullets: [
      {
        label: "Enterprise Telecom Applications",
        text: "Contributed to telecom application development and modernization initiatives supporting enterprise-scale digital platforms and telecom customer/business workflows.",
      },
      {
        label: "Frontend Architecture",
        text: "Worked on application architecture and modernization initiatives using Angular and JavaScript/TypeScript, evaluating framework capabilities, implementation patterns, and maintainability.",
      },
      {
        label: "Technical Solution Design",
        text: "Participated in technical assessments, proof-of-concept implementations, architecture discussions, and solution evaluation to address complex application requirements.",
      },
      {
        label: "Application Performance & Reliability",
        text: "Investigated production issues, application bottlenecks, and reliability challenges, contributing to a reported 50% reduction in production UI issues.",
      },
      {
        label: "Developer Productivity",
        text: "Introduced reusable engineering patterns, including route guards and standalone APIs, to simplify development, improve maintainability, and support developer productivity.",
      },
      {
        label: "Technical Problem-Solving",
        text: "Collaborated with cross-functional engineering teams to troubleshoot complex issues, identify root causes, improve code quality, and implement reliable solutions.",
      },
      {
        label: "Engineering Standards",
        text: "Contributed to code reviews, reusable implementation patterns, modernization practices, and maintainable engineering standards.",
      },
      {
        label: "Cross-Team Collaboration",
        text: "Partnered with engineering teams to coordinate technical solutions, resolve dependencies, and support successful delivery of application enhancements and modernization initiatives.",
      },
      {
        label: "Recognition",
        text: "Received five Above and Beyond awards between 2023 and 2024 and an Ace Team Award in March 2024.",
      },
    ],
  },
  {
    company: "Tata Consultancy Services",
    location: "Pune",
    role: "Senior Software Engineer",
    period: "May 2017 – Feb 2022",
    summary:
      "Developed and supported enterprise banking applications, including the Bank of Montreal online portal, with a focus on application architecture, secure development, integration reliability, maintainability, and performance.",
    bullets: [
      {
        label: "Application Architecture",
        text: "Drove frontend architecture initiatives for enterprise banking applications, improving maintainability, modularity, and implementation consistency.",
      },
      {
        label: "Technical Design",
        text: "Participated in architecture discussions, technical solution evaluations, development planning, and application enhancement initiatives.",
      },
      {
        label: "API & Integration Reliability",
        text: "Collaborated with backend teams to improve application integration flows and reliability, contributing to a 22% reduction in retry rates.",
      },
      {
        label: "Security & Quality",
        text: "Contributed to secure application development, code reviews, troubleshooting, and quality improvements in a security-sensitive banking environment.",
      },
      {
        label: "Engineering Collaboration",
        text: "Worked with cross-functional teams to resolve technical challenges, improve application stability, and support reliable delivery.",
      },
      {
        label: "Recognition",
        text: "Received the Excellence Engineer Award.",
      },
    ],
  },
  {
    company: "Eccentric Solutions",
    location: "Pune",
    role: "Software Engineer",
    period: "Aug 2016 – Dec 2016",
    summary:
      "Contributed to frontend development, performance optimization, code reviews, and application modernization initiatives involving Angular and React.",
    bullets: [],
  },
  {
    company: "L&T Infotech",
    location: "Pune",
    role: "Software Engineer Trainee",
    period: "Feb 2015 – Jun 2016",
    summary:
      "Contributed to modular frontend architecture for the Nordea Bank Insurance Portal, supporting a reported 20% improvement in development productivity.",
    bullets: [],
  },
];

export const awards = [
  { title: "Engineering Excellence Award", org: "ModMed", when: "Sept 2025, Jan 2026" },
  { title: "Ace Team Award", org: "Netcracker", when: "March 2024" },
  { title: "Above and Beyond Awards (5)", org: "Netcracker", when: "2023–2024" },
  { title: "Excellence Engineer Award", org: "TCS", when: "" },
];

export const education = [
  {
    title: "Bachelor of Technology — Electronics & Communications Engineering",
    org: "CMRCET (JNTUH)",
    when: "May 2014",
    score: "9.1 CGPA",
  },
  {
    title: "Class 12",
    org: "Narayana Jr. College, Vijayawada",
    when: "April 2010",
    score: "91.1%",
  },
  {
    title: "Class 10 (SSC)",
    org: "ZPHS, Mohammadapur",
    when: "April 2008",
    score: "90.0%",
  },
];

export const certifications = ["Anthropic Certified Engineer", "NCFM Certified"];
