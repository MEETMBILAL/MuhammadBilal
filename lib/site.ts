export const SITE = "https://muhammaddbilal.vercel.app";
export const NAME = "Muhammad Bilal";
export const EMAIL = "dmbilaldev@gmail.com";
export const PHONE = "+92 309 3146450";
export const GITHUB = "https://github.com/meetmbilal";
export const LINKEDIN = "https://linkedin.com/in/meetmbilal";
export const HEADLINE =
  "Full Stack Engineer | Engineering Scalable SaaS Products & High-Performance MVPs | Next.js, TypeScript & Python Architect";
export const ABOUT =
  "As a performance-driven Full Stack Engineer, I specialize in creating scalable, production-grade applications that bridge sophisticated aesthetics with robust system architecture. With expertise in the React/Next.js ecosystem and Python/Django frameworks, I have successfully delivered enterprise SaaS platforms and real-time analytics dashboards. My work is grounded in strict type-safety and clean code principles, ensuring high performance and reliability. I'm passionate about building solutions that enhance user experiences. Let's connect to explore opportunities for collaboration on innovative projects:";
export const SECTIONS = [
  { label: "About", href: "/#about" },
  { label: "Services", href: "/#services" },
  { label: "Projects", href: "/#projects" },
  { label: "Experience", href: "/#experience" },
  { label: "FAQ", href: "/#faq" },
];
export const FAQ = [
  ["Who is Muhammad Bilal and what web development services does he offer?", "Muhammad Bilal (known as meetmbilal or dmbilal) is a Full Stack Developer based in Bahawalpur, Punjab, Pakistan, serving clients globally. He provides full-stack web engineering, custom web applications, SaaS MVP development, frontend engineering in React/Next.js, Python/Django REST API backends, and responsive UI modernization."],
  ["How does Muhammad Bilal build SaaS MVPs from scratch?", "Muhammad Bilal builds full-stack MVPs end-to-end: relational database schema design (SQLite/PostgreSQL), secure user authentication, core business logic services in Python/Django, and typed, responsive client frontends in React and Next.js. His flagship delivery is EVT SaaS (EasyEstimate), an AI-assisted cost estimation, quote creation, and invoice generation platform for construction professionals."],
  ["What technologies, databases and frameworks does Muhammad Bilal use?", "Frontend: React, Next.js (App Router), TypeScript, JavaScript (ES6+), Tailwind CSS, HTML5, CSS3, Bootstrap. Backend and APIs: Python, Django, Node.js, REST API architecture, Axios, SQLite, relational modeling, session and token authentication. Tools: Git, GitHub, Vite, Vercel, Figma, VS Code and Chrome DevTools."],
  ["Is Muhammad Bilal available for freelance contracts and remote employment?", "Yes. Muhammad Bilal is open to remote developer contracts, freelance project engagements and full-stack engineering roles worldwide, and is also available on-site in Bahawalpur, Pakistan (UTC+5)."],
  ["Can Muhammad Bilal collaborate remotely across different timezones?", "Yes. Operating from Pakistan (UTC+5), Muhammad Bilal coordinates with US, UK, European and Gulf timezones using asynchronous communication habits (daily end-of-day written logs, staging review links, clear Git commit hygiene) and flexible overlap hours for real-time video calls and technical syncs."],
  ["What is the process to hire Muhammad Bilal for a project or remote role?", `Email ${EMAIL} with your project. Projects follow a 4-step delivery cycle: Discovery Call & Constraint Mapping, Milestone-Based Fixed Scope, Weekly Staging Builds & Direct Code Reviews, and Production Deployment with 100% Client Code Ownership.`],
  ["Who owns the code, intellectual property and deployment infrastructure?", "The client retains 100% intellectual property ownership from day one. All Git repositories, environment credentials, database instances and hosting configurations are created inside the client's accounts with zero vendor lock-in, and a 30-day post-launch warranty window applies."],
  ["How can I contact Muhammad Bilal?", `Email ${EMAIL}, call ${PHONE}, or connect on LinkedIn (linkedin.com/in/meetmbilal) and GitHub (github.com/MEETMBILAL). Response within 24 hours.`],
];

export const NAV_SCHEMA = SECTIONS.map((s) => ({ "@type": "SiteNavigationElement", name: s.label, url: `${SITE}${s.href}` }));
