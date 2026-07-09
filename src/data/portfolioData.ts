export interface Experience {
  company: string;
  role: string;
  duration: string;
  description: string[];
  technologies: string[];
}

export interface Project {
  title: string;
  category: string;
  overview: string;
  problem: string;
  solution: string;
  technologies: string[];
  features: string[];
  githubUrl?: string;
  liveUrl?: string;
  stats?: { label: string; value: string };
}

export interface SkillGroup {
  category: string;
  skills: string[];
}

export interface Certification {
  name: string;
  issuer: string;
  link: string;
}

export interface PortfolioData {
  name: string;
  title: string;
  tagline: string;
  location: string;
  summary: string;
  aboutStory: string;
  contact: {
    email: string;
    phone: string;
    linkedin: string;
    github: string;
  };
  statistics: { label: string; value: string; description: string }[];
  experience: Experience[];
  projects: Project[];
  skills: SkillGroup[];
  certifications: Certification[];
  education: {
    degree: string;
    institution: string;
    year: string;
    details: string;
  };
}

export const portfolioData: PortfolioData = {
  name: "Sanket Kumar Gupta",
  title: "Frontend Engineer",
  tagline: "Translating complex functional requirements into performant, secure, and visually stunning interactive experiences.",
  location: "Gurgaon, Haryana, India",
  summary: "Results-driven Frontend Developer with over 2 years of professional and internship experience specializing in React.js, Next.js, and TypeScript. Proven expertise in building performant, secure, and responsive web applications, including HRMS platforms, interactive data visualization dashboards, and fintech interfaces. Adept at translating design concepts into modular, reusable components using Tailwind CSS and Shadcn UI.",
  aboutStory: "My journey into technology is unique. Graduating with a Bachelor of Arts in English, I discovered a deep parallel between constructing elegant prose and writing structured, maintainable code. This linguistic foundation drives my attention to semantic correctness, clean naming conventions, and user-centered communication. Over the past 2+ years, I have engineered high-performance dashboards, secure payment interfaces, and modular administrative portals, proving that coding is as much about clarity, empathy, and logic as it is about syntax.",
  contact: {
    email: "sankethcc@gmail.com",
    phone: "+91 7870911299",
    linkedin: "https://www.linkedin.com/in/sankethcc/",
    github: "https://github.com/sankethcc"
  },
  statistics: [
    { label: "Years of Experience", value: "2+", description: "Professional & Internship experience" },
    { label: "Transactions Secured", value: "100%", description: "End-to-end data encryption" },
    { label: "Performance Boost", value: "25%+", description: "Optimized render speed & retention" },
    { label: "Dashboards Created", value: "10+", description: "From scratch data visualizers" }
  ],
  experience: [
    {
      company: "EPVI (Enlog)",
      role: "Frontend Developer (React/Next.js)",
      duration: "Aug 2025 – Present",
      description: [
        "Architected attendance tracking, leave management, employee grievance tracking, and reimbursement workflow modules inside the company HRMS.",
        "Optimized landing page load speed and core web vitals, implementing custom responsive Tailwind components to enhance mobile-first layouts.",
        "Collaborated closely with designers and backend teams to implement real-time server-side and client-side data binding."
      ],
      technologies: ["React.js", "Next.js", "TypeScript", "Tailwind CSS", "Shadcn UI", "REST APIs"]
    },
    {
      company: "BI Hub Solution",
      role: "Frontend Developer (React.js)",
      duration: "Nov 2024 – May 2025",
      description: [
        "Built a customizable Power BI-like drag-and-drop dashboard interface from scratch, enabling real-time analytics visualizations.",
        "Developed custom complex charting widgets, resulting in a 30% increase in layout clarity and user comprehension.",
        "Programmed role-based dashboard layout customization and state synchronization with automatic local and remote database saves.",
        "Refactored state management to utilize lightweight memoization, preventing redundant renders on large datasets."
      ],
      technologies: ["React.js", "TypeScript", "Recharts", "Redux", "REST APIs", "Tailwind CSS"]
    },
    {
      company: "NeoByt Fintech",
      role: "React Developer Intern",
      duration: "Jan 2024 – Sep 2024",
      description: [
        "Engineered highly secure payment gateway templates for AEPS (Aadhaar Enabled Payment System) and BBPS, boosting transaction reliability by 20%.",
        "Developed a modern QR-code and Auth Code instant authentication flow, increasing sign-in engagement by 15%.",
        "Implemented strict payload cryptography, securing client transactions and eliminating data breach channels entirely."
      ],
      technologies: ["React.js", "Redux Toolkit", "CryptoJS", "Tailwind CSS", "REST APIs"]
    },
    {
      company: "AIE Technologies",
      role: "React.js Developer Intern",
      duration: "Oct 2023 – Dec 2023",
      description: [
        "Built an Account Management System (AMS) dashboard that streamlined customer service operations and reduced task completion times by 30%.",
        "Created an interactive super-admin workspace enabling managers to generate, distribute, and grade custom web quizzes."
      ],
      technologies: ["React.js", "Material UI", "JavaScript", "HTML", "CSS"]
    }
  ],
  projects: [
    {
      title: "BI Hub Dashboard Builder",
      category: "Interactive Dashboard",
      overview: "A sophisticated dashboard creation platform built to rival Power BI, allowing real-time charting, analytics creation, and dynamic report distribution.",
      problem: "Enterprise clients needed custom, easily configurable analytics dashboards without writing code, but existing tools were either too rigid or slow to render massive real-time data feeds.",
      solution: "Created an optimized drag-and-drop grid interface with customized SVG/Canvas components, lightweight component hooks, and server-side state syncing. Implemented fine-grained role authorization filters.",
      technologies: ["React.js", "TypeScript", "Recharts", "Redux", "Tailwind CSS", "Node.js"],
      features: [
        "Dynamic chart types: Area, Scatter, Bar, Line, and Radial Gauge",
        "Interactive filters: date ranges, region filters, and metrics selector",
        "Fine-grained user permission toggles",
        "Optimized virtualized rendering for large datasets"
      ],
      stats: { label: "Engagement Boost", value: "+30%" },
      // githubUrl: "https://github.com/sankethcc",
      liveUrl: "https://decisionpulse.innovationalofficesolution.com/"
    },
    {
      title: "Secure AEPS & BBPS Fintech Interface",
      category: "Fintech Platform",
      overview: "A highly secure payment processing dashboard supporting Aadhaar-based payments and Bharat Bill payment systems with encrypted validation.",
      problem: "Public payment booths suffered from drop-outs and malicious payload intercepts, causing up to a 5% transaction failure rate and trust decay.",
      solution: "Developed highly resilient frontend transaction validation schemas with end-to-end encryption. Built a dual-factor QR and temporary auth-token login system.",
      technologies: ["React.js", "TypeScript", "CryptoJS", "Redux Toolkit", "Tailwind CSS"],
      features: [
        "Secure wallet transaction tracking and error logs",
        "Zero-knowledge client-side encryption before api dispatch",
        "Instant-auth dashboard access via encrypted QR scans",
        "Responsive, high-contrast UI suitable for low-end tablets"
      ],
      stats: { label: "Reliability Rate", value: "99.9%" },
      liveUrl: "https://web.neobyt.com/"
    },
    {
      title: "Click & Connect E-Commerce Ecosystem",
      category: "E-Commerce",
      overview: "A full-featured online storefront with rapid sorting, reactive shopping cart integrations, secure authentication, and a complete admin control panel.",
      problem: "Most developer-made e-commerce templates focus only on checkout, neglecting business inventory tracking, search indexing, and profile caching.",
      solution: "Engineered an all-in-one storefront that handles reactive category and price filtering natively on the client, synced with a custom-built inventory controller dashboard.",
      technologies: ["Next.js", "React.js", "Tailwind CSS", "Context API", "Local Storage"],
      features: [
        "High-performance client-side sorting and fuzzy searching",
        "Persistent cart and favorite states across sessions",
        "Interactive product editor, inventory count and transaction overview graphs",
        "Secure profile edit controls with metadata validations"
      ],
      stats: { label: "Inventory Accuracy", value: "100%" },
      githubUrl: "https://github.com/sankethcc/click-connect",
      liveUrl: "https://sanket-click-connect.netlify.app"
    }
  ],
  skills: [
    {
      category: "Frontend Core",
      skills: ["React.js", "Next.js", "TypeScript", "JavaScript (ES6+)", "HTML5", "CSS3"]
    },
    {
      category: "Styling & UI",
      skills: ["Tailwind CSS", "Shadcn UI", "Material UI", "Bootstrap"]
    },
    {
      category: "Mobile & Hybrid",
      skills: ["Flutter", "Dart"]
    },
    {
      category: "State & Data",
      skills: ["Redux / Redux Toolkit", "Context API", "REST APIs", "Recharts"]
    },
    {
      category: "Tools & DevOps",
      skills: ["Git", "GitHub", "CI/CD", "NPM", "PostCSS"]
    }
  ],
  certifications: [
    {
      name: "React.js Developer Certification",
      issuer: "Udemy & LinkedIn Learning",
      link: "https://drive.google.com/file/d/1PpJB8ThvaOc6aA2sWgw1oUDdbM5ZuZUl/view?usp=drive_link"
    },
    {
      name: "Advanced JavaScript & Algorithms",
      issuer: "HackerRank & Udemy",
      link: "https://drive.google.com/file/d/1BIs3lWKkFpgKrtIoh8ebraX2rHbUJOuz/view?usp=drive_link"
    }
  ],
  education: {
    degree: "Bachelor of Arts in English",
    institution: "Giridih College (Vinoba Bhave University)",
    year: "Graduated 2020",
    details: "English Literature graduate, merging language structure, communication, and visual clarity into code."
  }
};
