const PORTFOLIO_DATA = {
  profile: {
    name: "Jose Antonio Rafael Y. Festin",
    nickname: "Ralph",
    title: "BS Information Systems • Full Stack & Web Developer",
    email: "ralphfestin57@gmail.com",
    phone: "+639912923588",
    location: "Western Bicutan, Taguig, 1630 Metro Manila",
    github: "https://github.com/MrMysteryR",
    linkedin: "https://www.linkedin.com/in/jose-antonio-rafael-festin-082925278",
    facebook: "https://www.facebook.com/jose.antonio.rafael.festin/",
    resumePdf: "assets/Resume.pdf"
  },

  // Automatically pulls ONLY public repositories from MrMysteryR
  githubSync: {
    enabled: true,
    username: "MrMysteryR",
    filterTopic: "", // Leave "" to show all public repos, or set to "portfolio" to filter by topic
    excludeRepos: ["digital-portfolio", "MrMysteryR"],
    maxRepos: 12,
    // Optional: Map any repo name to a live URL (e.g. Apps Script, itch.io, Vercel)
    liveDemos: {
      // "repo-name": "https://your-live-demo-url.com"
    }
  },

  resume: {
    summary:
      "BS Information Systems student at De La Salle College of Saint Benilde and consistent Dean's Lister experienced in full-stack web development, Google Apps Script automation, and interactive JavaScript game development.",
    education: [
      {
        degree: "Bachelor of Science in Information Systems",
        school: "De La Salle College Of Saint Benilde",
        period: "2024 – 2027",
        bullets: [
          "Dean's Lister 1st Term and 2nd Term (2nd year)",
          "Dean's Lister 1st Term and 2nd Term (3rd year)"
        ]
      }
    ],
    experience: [
      {
        role: "Full Stack Developer",
        company: "De La Salle College Of Saint Benilde",
        period: "10/2026 – 12/2026",
        bullets: [
          "Developed a role-based Housekeeping Management Portal using Google Apps Script and Google Sheets to automate multi-campus routine scheduling, employee management, and real-time task notifications."
        ]
      },
      {
        role: "Volunteer Web Developer",
        company: "Benilde STRAINS",
        period: "06/2024 – 09/2026",
        bullets: [
          "Developed interactive web games using JavaScript and Visual Studio Code for the Student Trainers (STRAINS) annual Interaktive websites from 2024 to 2026.",
          "Created 3 out of 6 games during my volunteer on 2024 and contributing to the creation of 1 other.",
          "Created 2 web games and guided other members in their task during my volunteer on 2025."
        ]
      },
      {
        role: "Student Assistant",
        company: "Thy Covenant Montessori School",
        period: "09/2022 – 02/2023",
        bullets: [
          "Provided support to teachers and faculty with daily tasks and ensured smooth classroom operations."
        ]
      }
    ],
    skills: [
      "C# Programming",
      "Python Programming",
      "Web Development",
      "HTML, CSS, and JavaScript",
      "Vibe Coding",
      "Willingness to learn"
    ],
    interests: [
      "Playing Video Games",
      "Watching Shows",
      "Learning New Things",
      "Playing The Violin"
    ]
  },

  internship: {
    roleTitle: "Full Stack Developer — De La Salle College Of Saint Benilde (10/2026 – 12/2026)",
    overview:
      "Developed a role-based Housekeeping Management Portal using Google Apps Script and Google Sheets to automate multi-campus routine scheduling, employee management, and real-time task notifications.",
    liveDemoUrl: "", // Optional: Paste your Google Apps Script sandbox /exec URL here
    videoDemo: {
      title: "Housekeeping Management Portal — System Walkthrough",
      src: "", // Optional: Set to "assets/internship-demo.mp4" if you add a screen recording
      caption: "Screen recording demonstrating multi-campus routine scheduling, employee management, and real-time task notifications."
    },
    tasks: [
      {
        title: "Role-Based Housekeeping Management Portal",
        image: "assets/internship-1.png",
        description:
          "Built a multi-campus web portal with role-based access, automated routine scheduling, employee management, and real-time task notifications backed by Google Sheets.",
        tools: "Google Apps Script, HTML/CSS/JavaScript, Google Sheets"
      },
      {
        title: "Multi-Campus Routine & Task Notification Workflows",
        image: "assets/internship-2.png",
        description:
          "Streamlined daily operational assignments across campuses with automated tracking and real-time status updates for staff and supervisors.",
        tools: "Google Apps Script, Google Sheets"
      }
    ]
  },

  reflections: {
    lessonsLearned:
      "College taught me that building reliable software requires both technical problem-solving and teamwork—from developing campus-wide systems to mentoring fellow developers on interactive web projects.",
    careerGoals:
      "My goal is to build a career as a Full Stack Developer or Business Systems Analyst, creating practical web applications and automated workflows that solve real organizational needs.",
    commitmentStatement:
      "I am committed to continuous learning, writing clean and maintainable code, and collaborating effectively to deliver user-friendly digital solutions.",
    nextSteps:
      "Complete my BS Information Systems degree at De La Salle College of Saint Benilde, publish live playable demos of my web and game projects on GitHub, and continue expanding my full-stack development toolkit."
  }
};