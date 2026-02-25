// Portfolio data structure - Yogesh Gupta
// Updated with actual resume data

export const personal = {
  name: "Yogesh Gupta",
  title: "Full-Stack Developer",
  bio: "Computer Science student specializing in full-stack web development, database-driven applications, and digital platform development. Experienced in building scalable systems with structured data management, backend APIs, and user-facing dashboards using React.js and Node.js.",
  email: "yogesh14009@gmail.com",
  phone: "+91 7991318997",
  location: "Karnataka, India",
  socials: {
    github: "https://github.com/YOGESH1400G",
    linkedin: "https://linkedin.com/in/yogesh-gupta",
    twitter: "",
  },
};

export const skills = [
  {
    category: "Languages",
    color: "purple",
    icon: "💻",
    items: [
      { 
        name: "JavaScript", 
        level: 95, 
        icon: "🟨",
        description: "Primary language for full-stack development with React and Node.js"
      },
      { 
        name: "Python", 
        level: 75, 
        icon: "🐍",
        description: "Backend scripting, data processing, and automation"
      },
      { 
        name: "Java", 
        level: 70, 
        icon: "☕",
        description: "Object-oriented programming and algorithms"
      },
      { 
        name: "SQL", 
        level: 85, 
        icon: "🗄️",
        description: "Database querying, optimization, and design"
      },
    ],
  },
  {
    category: "Frontend",
    color: "blue",
    icon: "🎨",
    items: [
      { 
        name: "React.js", 
        level: 95, 
        icon: "⚛️",
        description: "Building dynamic UIs with React 18, hooks, and modern patterns"
      },
      { 
        name: "HTML5", 
        level: 95, 
        icon: "📄",
        description: "Semantic markup and web standards"
      },
      { 
        name: "CSS3", 
        level: 90, 
        icon: "🎨",
        description: "Responsive design, animations, and glassmorphism"
      },
      { 
        name: "Redux Toolkit", 
        level: 85, 
        icon: "🔄",
        description: "State management for complex applications"
      },
    ],
  },
  {
    category: "Backend",
    color: "yellow",
    icon: "⚙️",
    items: [
      { 
        name: "Node.js", 
        level: 92, 
        icon: "🟢",
        description: "Backend runtime for scalable server-side applications"
      },
      { 
        name: "Express.js", 
        level: 90, 
        icon: "🚂",
        description: "RESTful API development and middleware"
      },
      { 
        name: "REST APIs", 
        level: 92, 
        icon: "🔌",
        description: "API design, implementation, and optimization"
      },
      { 
        name: "Prisma ORM", 
        level: 85, 
        icon: "🔷",
        description: "Database ORM with caching and query optimization"
      },
    ],
  },
  {
    category: "Databases",
    color: "green",
    icon: "🗄️",
    items: [
      { 
        name: "MongoDB", 
        level: 88, 
        icon: "🍃",
        description: "NoSQL database for scalable applications"
      },
      { 
        name: "MySQL", 
        level: 85, 
        icon: "🐬",
        description: "Relational database design and optimization"
      },
      { 
        name: "Redis", 
        level: 80, 
        icon: "🔴",
        description: "In-memory data store for caching and pub/sub"
      },
      { 
        name: "Database Design", 
        level: 88, 
        icon: "📐",
        description: "Schema design, indexing, and optimization"
      },
    ],
  },
  {
    category: "Tools & DevOps",
    color: "purple",
    icon: "🛠️",
    items: [
      { 
        name: "Git/GitHub", 
        level: 92, 
        icon: "📦",
        description: "Version control and collaborative development"
      },
      { 
        name: "Docker", 
        level: 82, 
        icon: "🐳",
        description: "Containerization and deployment"
      },
      { 
        name: "Socket.io", 
        level: 88, 
        icon: "🔌",
        description: "Real-time bidirectional communication"
      },
      { 
        name: "Vite", 
        level: 90, 
        icon: "⚡",
        description: "Modern build tool for fast development"
      },
      { 
        name: "Postman", 
        level: 85, 
        icon: "📮",
        description: "API testing and documentation"
      },
      { 
        name: "Cloud Deployment", 
        level: 80, 
        icon: "☁️",
        description: "Platform deployment and infrastructure"
      },
    ],
  },
];

export const projects = [
  {
    id: "project-1",
    title: "Chess Management Portal",
    description: "Architected and deployed a full-stack digital management platform supporting 1000+ concurrent users with structured storage and real-time data access. Designed scalable database schemas and engineered secure RESTful APIs.",
    image: "/projects/chess.png",
    tech: ["React 18", "Vite", "Node.js", "Express.js", "Redux Toolkit", "Socket.io"],
    github: "https://github.com/YOGESH1400G",
    demo: "https://chess-portal.vercel.app",
    featured: true,
    date: "2025-12",
    metrics: {
      users: "1000+",
      uptime: "99.7%",
      latency: "-40%",
    },
  },
  {
    id: "project-2",
    title: "Real-Time Collaborative Code Editor",
    description: "Developed a distributed real-time collaborative platform supporting simultaneous access and modification by multiple users. Implemented CRDT-based synchronization achieving ±100ms real-time consistency latency.",
    image: "/projects/code-editor.png",
    tech: ["React", "Node.js", "Socket.io", "CRDT", "Docker", "Redis"],
    github: "https://github.com/YOGESH1400G",
    demo: "https://collab-editor.vercel.app",
    featured: true,
    date: "2025-10",
    metrics: {
      latency: "±100ms",
      concurrent: "50+",
      secure: "✓",
    },
  },
  {
    id: "project-3",
    title: "Developer Journey Portfolio",
    description: "An interactive visualization showcasing the developer journey from HTML to deployment with smooth scroll animations, glassmorphic design, and anti-gravity effects.",
    image: "/projects/portfolio.png",
    tech: ["React", "GSAP", "Framer Motion", "Lenis", "Vite"],
    github: "https://github.com/YOGESH1400G/portfoli0",
    demo: "https://yogesh-portfolio.vercel.app",
    featured: true,
    date: "2026-02",
    metrics: {
      performance: "99%",
      animations: "10+",
      responsive: "✓",
    },
  },
];

export const education = [
  {
    id: "edu-1",
    degree: "Bachelor of Technology in Computer Science and Engineering",
    institution: "Indian Institute of Information Technology (IIIT) Dharwad",
    location: "Karnataka, India",
    startDate: "2023-08",
    endDate: "2027-05",
    gpa: "7.54/10.0",
    achievements: [
      "Expected Graduation: May 2027",
      "Relevant Coursework: Database Management Systems, Software Engineering, Web Development",
      "Additional Coursework: Data Structures & Algorithms, Operating Systems, Computer Networks",
      "Active learning: Artificial Intelligence, Machine Learning",
    ],
    courses: [
      "Database Management Systems",
      "Software Engineering",
      "Web Development",
      "Data Structures & Algorithms",
      "Operating Systems",
      "Computer Networks",
      "Artificial Intelligence",
      "Machine Learning",
    ],
  },
  {
    id: "edu-2",
    degree: "Extracurricular & Activities",
    institution: "Google Developers Group (GDG)",
    location: "Web Development Team Member",
    startDate: "2024-01",
    endDate: null,
    achievements: [
      "Developed and contributed to 3+ scalable web applications using React.js and JavaScript",
      "Collaborated using Git/GitHub, improving code quality and following industry-standard practices",
      "Part of GDG development team focusing on modern web technologies",
    ],
  },
];

export const experience = [
  {
    id: "exp-1",
    title: "Full Stack Developer Intern",
    company: "Oasis Infobyte",
    location: "Remote",
    startDate: "2025-06",
    endDate: "2025-08",
    description: [
      "Engineered and deployed 3+ full-stack web platforms using React.js and Node.js, handling structured application data for hundreds of users",
      "Architected and implemented scalable RESTful APIs for efficient data storage, retrieval, and management",
      "Designed and implemented caching strategies using Prisma ORM, reducing average query execution time by 30%",
      "Developed robust authentication, access control, and role-based data management systems",
      "Built responsive frontend dashboards integrated with backend services for efficient monitoring and data management",
      "Improved backend scalability and data handling efficiency by optimizing API performance, reducing server response time by 25%",
    ],
    tech: ["React.js", "Node.js", "Prisma ORM", "REST APIs", "Authentication"],
  },
];

// Summary statistics (derived from above data)
export const stats = {
  yearsExperience: 1,
  projectsCompleted: 6, // 3 major + 3+ GDG projects
  technologiesMastered: skills.reduce((acc, cat) => acc + cat.items.length, 0),
  coffeeCups: "∞",
};
