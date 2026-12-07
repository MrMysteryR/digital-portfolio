const PORTFOLIO_DATA = {
  profile: {
    name: "Jose Antonio Rafael Yee Festin",
    title: "BS Information Systems • Systems Analysis & Web Development",
    email: "your.email@example.com",
    location: "Taguig, Metro Manila",
    github: "https://github.com/yourusername",
    linkedin: "https://linkedin.com/in/yourusername",
    resumePdf: "assets/resume.pdf"
  },

  // Automatically pulls repositories tagged with "portfolio" on GitHub
  githubSync: {
    enabled: true,
    username: "yourusername",           // Replace with your exact GitHub username
    filterTopic: "portfolio",           // Only shows repos tagged with this topic
    excludeRepos: ["digital-portfolio"],
    maxRepos: 6
  },

  resume: {
    summary:
      "Information Systems student at De La Salle-College of Saint Benilde experienced in web application development, database structuring, and process documentation. Focused on building clean, reliable operational tools and user-centered interfaces.",
    education: [
      {
        degree: "Bachelor of Science in Information Systems",
        school: "De La Salle-College of Saint Benilde (DLS-CSB)",
        period: "Present",
        details: "Focus Areas: Systems Analysis & Design, Enterprise Architecture, Database Management, Web Development"
      }
    ],
    experience: [
      {
        role: "Information Systems Intern (OJT)",
        company: "De La Salle-College of Saint Benilde",
        period: "2026",
        bullets: [
          "Developed a web-based housekeeping routine, location, employee, and task management portal using Google Apps Script, modular HTML/CSS/JS, and Google Sheets.",
          "Standardized multi-campus floor and room master lists using Python (pandas) and authored system documentation, user guides, and UAT test cases."
        ]
      }
    ],
    skills: [
      "HTML / CSS / JavaScript",
      "Google Apps Script",
      "Python (pandas)",
      "Google Sheets & SQL",
      "Godot (GDScript)",
      "Systems Analysis & UAT",
      "Technical Documentation"
    ],
    certifications: [
      "Microsoft Certified: Azure AI Fundamentals (Certiport / Credly)",
      "SABI Career Launchpad — Data Analyst Interview Prep & Workplace Etiquette"
    ]
  },

  internship: {
    roleTitle: "On-the-Job Training — Information Systems Intern",
    overview:
      "Designed and deployed internal web tools, standardized cross-campus facility datasets, and produced end-user documentation and UAT scripts for institutional workflows.",
    videoDemo: {
      title: "Completed System Walkthrough & Demo",
      src: "assets/internship-demo.mp4",
      caption: "Screen recording demonstrating routine scheduling, task assignment views, and dashboard workflows."
    },
    tasks: [
      {
        title: "Housekeeping Routine & Task Management Portal",
        image: "assets/internship-1.png",
        description:
          "Built a multi-campus web portal with role-based task views, custom modal dialogs, inline header actions, and automated Google Sheets database logging.",
        tools: "Google Apps Script, HTML/CSS/JS, Google Sheets"
      },
      {
        title: "Campus Master Data Standardization & UAT Documentation",
        image: "assets/internship-2.png",
        description:
          "Cleaned and standardized floor and room master lists across campuses using Python scripts, and authored step-by-step user manuals and Google Forms UAT test cases.",
        tools: "Python (pandas), Excel, Google Forms"
      }
    ]
  },

  // Add non-GitHub academic deliverables here (PDF reports, case studies, Drive links)
  // GitHub repos tagged "portfolio" will automatically appear right above these!
  academicWork: [
    {
      title: "Systems Analysis & Documentation Portfolio",
      type: "Academic Deliverable",
      image: "assets/academic-1.png",
      description:
        "Comprehensive system architecture diagrams, data privacy notices, user guides, and structured testing documentation.",
      linkLabel: "View Document",
      linkUrl: "assets/resume.pdf"
    }
  ],

  reflections: {
    lessonsLearned:
      "College taught me that well-engineered systems only succeed when they are intuitive for the people using them every day. Combining technical execution with clear documentation and stakeholder empathy makes the biggest difference.",
    careerGoals:
      "My immediate goal is to grow as a Business Systems Analyst or Solutions Developer—designing reliable software tools and data workflows that solve real operational bottlenecks.",
    commitmentStatement:
      "I am committed to building clean, accessible, and well-documented software while upholding strong data privacy standards and continuous learning.",
    nextSteps:
      "Finalize my academic requirements, expand my live project demos on GitHub, and pursue deeper certifications in cloud architecture and data analytics."
  }
};