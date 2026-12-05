/* ==========================================================================
   EDIT THIS FILE to change anything on the site. Save, then refresh the page.
   ========================================================================== */
window.SITE = {
  settings: {
    adminPasscode: "admin123",   // passcode for the Admin panel (CHANGE THIS)
    formEndpoint: "",            // optional: Formspree / Web3Forms URL so messages reach your email
    siteUrl: ""                  // optional: your public URL once deployed
  },

  profile: {
    name: "Kavin",
    role: "Aspiring Full Stack Developer",
    tagline: "CSE Student",
    availability: "Open to internships and collaborations",
    email: "kavin@example.com",
    linkedin: "https://www.linkedin.com/in/your-handle",
    github: "https://github.com/your-handle"
  },

  about: {
    intro: [
      "I'm a third-year Computer Science Engineering student who enjoys turning real problems into working software. I like owning a project end to end: designing the database, writing the API, and shaping the interface people use.",
      "Most of my projects start from something I've seen go wrong in everyday systems, such as paper attendance sheets, slow hospital desk workflows, or library records kept in spreadsheets. Building a cleaner version teaches me more than any tutorial."
    ],
    goals: [
      "Land a full-stack developer internship by my final year.",
      "Ship projects that real users rely on, not only demos.",
      "Get deeper into backend design, databases and system performance."
    ],
    interests: ["Web development", "Backend APIs", "Database design", "UI engineering", "Problem solving", "Open source"]
  },

  skills: [
    { group: "Frontend", items: [{ name: "HTML", level: 92 }, { name: "CSS", level: 88 }, { name: "JavaScript", level: 82 }] },
    { group: "Backend", items: [{ name: "Python", level: 88 }, { name: "Java", level: 78 }, { name: "Flask", level: 84 }] },
    { group: "Databases", items: [{ name: "MySQL", level: 80 }, { name: "MongoDB", level: 82 }] }
  ],
  tools: ["Git & GitHub", "VS Code", "Postman", "Linux", "REST APIs", "Figma basics"],

  education: {
    current: {
      college: "PA College of Engineering and Technology",
      degree: "B.E. Computer Science and Engineering",
      department: "Department of Computer Science and Engineering",
      year: "Third year (2024 - 2028)",
      note: "Relevant coursework: Data Structures, DBMS, Operating Systems, Computer Networks, OOP with Java."
    },
    timeline: [
      { period: "2024 - 2028", title: "B.E. Computer Science and Engineering", place: "PA College of Engineering and Technology", detail: "CGPA: 8.5 / 10 (placeholder)" },
      { period: "2022 - 2024", title: "Higher Secondary (Class 12)", place: "Your School Name", detail: "Computer Science stream, 92% (placeholder)" },
      { period: "2022", title: "Secondary School (Class 10)", place: "Your School Name", detail: "94% (placeholder)" }
    ]
  },

  certifications: [
    { title: "Python for Everybody", issuer: "Coursera", date: "2025", kind: "Course", url: "" },
    { title: "MongoDB Basics", issuer: "MongoDB University", date: "2025", kind: "Course", url: "" },
    { title: "Full Stack Web Development Workshop", issuer: "College IEEE Student Branch", date: "2025", kind: "Workshop", url: "" },
    { title: "Java Programming Masterclass", issuer: "Udemy", date: "2024", kind: "Course", url: "" },
    { title: "Inter-college Hackathon: Finalist", issuer: "Tech Fest", date: "2026", kind: "Achievement", url: "" },
    { title: "SQL and Relational Databases", issuer: "NPTEL", date: "2024", kind: "Course", url: "" }
  ],

  // Replace resume/Kavin_Resume.pdf with your real resume (keep the same file name).
  resume: { file: "resume/Kavin_Resume.pdf", downloadName: "Kavin_Resume.pdf", updated: "December 2026" },

  // Starting projects. After the first load you can add, edit and delete projects in the Admin panel.
  projects: [
    { id: "p1", order: 1, featured: true, title: "Hospital Management System", slug: "hospital-management",
      summary: "Appointments, patient records and billing in one dashboard.",
      description: "A role-based web app for front desk staff, doctors and admins. Handles patient registration, appointment booking with clash detection, prescriptions and invoice generation.",
      tech: ["Python", "Flask", "MySQL", "JavaScript"], github: "https://github.com/your-handle/hospital-management", demo: "" },
    { id: "p2", order: 2, featured: true, title: "Smart Curriculum Activity & Attendance App", slug: "smart-attendance",
      summary: "Tracks class attendance and extracurricular activity credits.",
      description: "Faculty mark attendance in seconds and students see live percentages plus activity points toward their curriculum requirements. Includes shortage alerts and exportable reports.",
      tech: ["Flask", "MongoDB", "JavaScript", "Chart.js"], github: "https://github.com/your-handle/smart-attendance", demo: "https://example.com/demo" },
    { id: "p3", order: 3, featured: false, title: "Library Management System", slug: "library-management",
      summary: "Catalogue, issue and return tracking with fine calculation.",
      description: "Desktop-style application for librarians to manage books, members, due dates and fines, with search by title, author or ISBN.",
      tech: ["Java", "MySQL", "JDBC"], github: "https://github.com/your-handle/library-management", demo: "" },
    { id: "p4", order: 4, featured: false, title: "Personal Portfolio Website", slug: "portfolio-website",
      summary: "This site: responsive, animated, with a built-in admin panel.",
      description: "Responsive developer portfolio with a working contact form, an admin panel for managing projects and messages, and SEO-ready markup.",
      tech: ["HTML", "CSS", "JavaScript"], github: "https://github.com/your-handle/portfolio", demo: "https://example.com" }
  ]
};
