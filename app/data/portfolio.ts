export const personal = {
  name: "Msy Rizkia Yuniandari",
  shortName: "Rizkia",
  email: "msyrizkiayuniandari1@gmail.com",
  phone: "+62 82248472562",
  location: "Palembang, Indonesia",
  linkedin: "https://www.linkedin.com/in/rizkiayuniandari",
  instagram: "https://www.instagram.com/masayu_r/",
  whatsapp: "https://wa.me/6282248472562",
  cv: "https://drive.google.com/file/d/10MRi2Tb9nhQ0LLYsS4AUap9jojhJOy4m/view?usp=sharing",
  photo: "/full.jpeg",
};

export const about = {
  summary:
    "Frontend Developer experienced in designing and developing responsive website, including Iot monitoring dashboards, CRM platforms and company website. Experienced in developing web-based applications using Next.js, React.js, Typescript, and REST API integration, with basic knowledge of Phyton, JavaScript and MySQL databases. Familiar with application development workflow, CRUD operations, database management, debugging, and deployment. Experinced in collaborating with cross-functional engineering teams to develop solutions, resolve technical issues, and support application functionally.",
};

export const skills = {
  hard: ["HTML", "CSS", "Next.js", "React.js", "TypeScript", "Python", "JavaScript", "MySQL", "Frontend Architecture", "Responsive Web Design", "Interaction Design", "Design System"],
  soft: ["Analytical Skills", "Time Management", "Teamwork", "Attention to Detail", "Adaptability"],
  tools: ["Visual Studio Code", "Figma", "Git/Github", "Vercel", "Docker", "MySQL"],
};

export const experience = [
  {
    company: "PT. Venambak Kail Dipantara",
    location: "Sidoarjo, Indonesia",
    period: "Dec 2025 – Jun 2026",
    role: "Front-End Engineer Intern – Maganghub Kemnaker Internship Program",
    points: [
      "Designed 4+ UI mockups tailored to company needs, including a complete redesign of the Venambak mobile application with enhanced marketplace and device control functionalities.",
      "Developed 3 web platforms utilizing Next.js implementing CRUD operations and role-based access control (RBAC) to facilitate business operations and user management.",
      "Successfully integrated REST APIs for user data management, and utilized MQTT and WebSocket for real-time sensor updates and remote device control.",
      "Efficiently debugged frontend and deployment issues, resolving critical bugs and providing support for server configuration and website deployment.",
      "Collaborated closely with engineering teams through design reviews and feedback iterations, refining UI/UX solutions to ensure design consistency and smooth implementation.",
    ],
  },
];

export const educations = [
  {
    school: "Sriwijaya University",
    location: "Inderalaya, Indonesia",
    period: "Aug 2021 – Jul 2025",
    degree: "Bachelor of Informatics Engineering",
    gpa: "3.90 / 4.00",
    thesis: "",
    points: [
      "Designed 5+ UI mockups and prototypes, focusing on usability and responsive interfaces.",
      "Developed 3+ web-based academic projects using HTML, CSS and JavaScript integrated with MySQL databases.",
      "Collaborated with a team of 5 members to complete 20+ academic projects, ensuring affective teamwork and project issues.",
    ],
  },
  {
    school: "Bangkit Academy by Google, GoTo and Traveloka",
    location: "Indonesia",
    period: "Aug 2021 – Jul 2025",
    degree: "MSIB Batch 5 - Cloud Computing Student",
    gpa: "",
    thesis: "",
    points: [
      "Studied fundamental of IT Infrastructure, Computer Networking, System Administration, Google Cloud Computing, Backend Development, JavaScript, Web Development, Git/Github, and Programming Logic.",
      "Completed 5+ hands-on case studies and practical excercises.",
      "Collaborated with a team of 5 members, presenting final output to 3 mentors/stakeholders.",
    ],
  },
];

export type Project = {
  slug: string;
  title: string;
  category: string;
  role: string;
  description: string;
  responsibilities: string[];
  collaboration: string[];
  tech: string[];
  image?: string;
  link?: { label: string; url: string };
  note?: string;
};

export const projects: Project[] = [
  {
    slug: "crm-admin",
    title: "Admin CRM Website",
    category: "Intern project · PT. Venambak Kail Dipantara",
    role: "Front-End Engineer Intern",
    description:
      "An Admin CRM website with an interactive map that visualizes the distribution of Venambak devices across Indonesia. It includes sales analytics dashboards, customer management (CRUD), and complete order history tracking.",
    responsibilities: [
      "Designed a responsive UI/UX for desktop and mobile devices.",
      "Implemented the UI design using Next.js and TypeScript.",
      "Implemented CRUD functionality for efficient data management.",
      "Integrated REST APIs to create, retrieve, update, and delete customer data.",
      "Performed debugging, troubleshooting, and performance optimization.",
      "Assisted with deployment and server-side troubleshooting for production releases.",
    ],
    collaboration: ["Backend Engineer", "Project Manager"],
    tech: ["Next.js", "TypeScript", "REST API"],
    image: "/projects/project-3/crm1.png",
    link: {
      label: "View prototype",
      url: "https://www.figma.com/proto/vCMhrY1ZmZ3WaiwLclhsYX/web-admin-FIX?node-id=317-1049&p=f&t=bKjjvMsRQr6Ls8rF-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=317%3A1049",
    },
  },
  {
    slug: "iot-dashboard",
    title: "IoT Monitoring Dashboard",
    category: "Intern project · PT. Venambak Kail Dipantara",
    role: "Front-End Engineer Intern",
    description:
      "A web-based IoT dashboard for real-time device management. Users can monitor multiple devices, view online/offline status, control devices remotely, configure operating schedules, and track device-specific data. Venjet devices display energy consumption, while Sensor devices provide real-time water quality parameters: pH, temperature, salinity, ORP, DO, and TDS.",
    responsibilities: [
      "Designed a responsive UI/UX for desktop and mobile devices.",
      "Developed and implemented user interfaces using Next.js, integrating Role-Based Access Control (RBAC) to ensure secure, role-specific access.",
      "Integrated REST APIs, MQTT, and WebSocket for real-time data communication and device monitoring.",
      "Performed debugging, troubleshooting, and performance optimization.",
    ],
    collaboration: ["Backend Engineer", "Software Engineer", "Project Manager"],
    tech: ["Next.js", "TypeScript", "REST API", "MQTT", "WebSocket"],
    image: "/projects/project-4/monitoring.png",
    note: "Due to confidentiality agreements, the final deliverables of this project cannot be publicly shared.",
  },
  {
    slug: "company-profile",
    title: "Company Profile Website",
    category: "Intern project · PT. Venambak Kail Dipantara",
    role: "Front-End Engineer Intern",
    description:
      "A responsive company profile website built with Next.js and TypeScript, with a modern, user-friendly interface across desktop and mobile. Key pages include Products, Services, Media, Gallery, Careers, and Team.",
    responsibilities: [
      "Built and maintained the website with a focus on performance and usability.",
      "Redesigned several pages to improve usability, visual consistency, and user experience.",
      "Collaborated with the content team to present content accurately while keeping the design consistent.",
      "Performed front-end debugging, troubleshooting, and bug fixing.",
      "Took part in code reviews and testing to maintain code quality and system performance.",
    ],
    collaboration: ["Content Team", "Backend Engineer", "Project Manager"],
    tech: ["Next.js", "TypeScript"],
    image: "/projects/project-5/venambak.png",
    link: {
      label: "Visit website",
      url: "https://venambak.id/",
    },
  },
  {
    slug: "venambak-app",
    title: "Venambak Mobile App Redesign",
    category: "Intern project · PT. Venambak Kail Dipantara",
    role: "Front-End Engineer Intern",
    description:
      "A mobile platform that serves two needs in one app: a marketplace for buying devices and a control and monitoring app for IoT devices installed at aquaculture ponds.",
    responsibilities: [
      "Redesigned the Android interface of the Venambak mobile application.",
      "Designed the marketplace and device control features to expand the app's functionality.",
    ],
    collaboration: [],
    tech: ["UI/UX", "Figma", "Android"],
    image: "/projects/project-6/cover.png",
    link: {
      label: "View prototype",
      url: "https://www.figma.com/proto/OyyAspBSvFDYtI3YdFOe4T/marketplace?node-id=1-57&p=f&t=qMhGnUkykMYDuaKG-0&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=1%3A57",
    },
  },
  {
    slug: "serenepath",
    title: "SerenePath",
    category: "Bangkit final project · Google, GoTo, and Traveloka",
    role: "Cloud Computing",
    description:
      "A mental-health support app for teenagers, with Daily Conditions for mood tracking, Serene Article for educational content, Hotline for quick access to counseling, Music Therapy for relaxation, and About Mental Health for essential information.",
    responsibilities: [
      "Helped the team design mobile applications.",
      "Created and managed database and storage services.",
      "Deployed the trained ML model using Vertex AI and Node.js to create an API endpoint.",
      "Managed logging, monitoring, and alerting services.",
    ],
    collaboration: ["Machine Learning Student", "Mobile Development Student"],
    tech: ["Cloud", "Docker", "Postman", "Vertex AI", "Node.js"],
    image: "/projects/project-1/logo.jpg",
  },
  {
    slug: "revou",
    title: "RevoU Coding Camp Project",
    category: "Coding camp project",
    role: "Participant",
    description:
      "A website project for RevoU, an Indonesian online education platform offering industry-oriented bootcamps and courses in digital skills such as Digital Marketing, Data Analytics, and Software Engineering.",
    responsibilities: [
      "Sliced the layout based on the mockup and completed the profile page with a photo banner, company overview, and vision & mission.",
      "Applied responsive design on all pages for desktop and mobile.",
    ],
    collaboration: ["Project team"],
    tech: ["HTML", "CSS", "JavaScript"],
    image: "/projects/project-2/revou1.png",
  },
  {
    slug: "alghuroba",
    title: "Alghuroba Store",
    category: "Freelance Project",
    role: "Full-Stack Developer",
    description:
      "A company profile and product catalog website developed for Al Ghuroba Store, a family Muslim clothing store based in Palembang, Indonesia. The website provides store information, product catalog access, and direct links to WhatsApp, Shopee, Tokopedia, and Google Maps to help customers explore products and connect with the store.",
    responsibilities: [
      "Developed a responsive company profile and product catalog website using Next.js and React.",
      "Implemented responsive layouts and optimized image presentation for desktop and mobile devices.",
      "Integrated external links to WhatsApp, Shopee, Tokopedia, and Google Maps to simplify customer access to the store.",
      "Configured the custom domain and deployed the website using Cloudflare Pages.",
      "Configured SEO metadata, Open Graph, robots.txt, and sitemap.xml to support search engine visibility.",
      "Implemented Meta Pixel integration to track page views, 30-second engagement, and user interactions with WhatsApp, Shopee, and Google Maps links.",
    ],
    collaboration: ["UI/UX", "Store Owner"],
    tech: ["Next.JS", "React", "TypeScript", "Cloudflare Pages", "Google Search Console"],
    image: "/projects/project-8/alghuroba1.png",
    link: {
      label: "Visit website",
      url: "https://alghurobastore.com/",
    },
  },
];

export const certificates = [
  { title: "Graduate Internship Program (Maganghub)", org: "Kemnaker", date: "Jun 2026", link: "https://drive.google.com/file/d/1kwcdo4m7dfVDg29YL1mMm0QCFcIpc_9U/view?usp=sharing" },
  { title: "Intro to Software Engineering", org: "RevoU", date: "Nov 2025", link: "" },
  { title: "Training MSIB as Cloud Computing Cohort", org: "Bangkit Academy by Google, GoTo and Traveloka", date: "Jan 2024", link: "" },
  { title: "English for Business Communication", org: "The British Institute", date: "Jan 2024", link: "" },
  { title: "Seminar Opening Ceremony Universities Virtual Career Expo 2024", org: "CDC Sriwijaya University", date: "Oct 2024", link: "" },
  { title: "Seminar Digital Transformation: Elevating Customer Experience in a Changing World", org: "Tugu Insurance", date: "Oct 2024", link: "" },
  { title: "Seminar Start, Grow and Manage a Tech Startup", org: "Geek Academy", date: "Sep 2023", link: "" },
  { title: "Certificate of Participation in The 9th English Competition", org: "ALSA Sriwijaya University", date: "Oct 2018", link: "" },
];
