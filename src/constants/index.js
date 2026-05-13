import { Monitor, Server, Code, Database, Cpu, Globe } from "lucide-react";

export const navLinks = [
  { id: "about", title: "About" },
  { id: "experience", title: "Experience" },
  { id: "tech", title: "Tech" },
  { id: "projects", title: "Projects" },
  { id: "certificates", title: "Certificates" },
  { id: "contact", title: "Contact" },
];

export const services = [
  { title: "Full Stack Developer", icon: Monitor },
  { title: "Backend Engineer", icon: Server },
  { title: "Web3 Enthusiast", icon: Globe }
];

// Organized tech stack by categories
export const techCategories = {
  languages: [
    { name: "Java", color: "#e76f00", iconName: "Java" },
    { name: "C", color: "#00599c", iconName: "C" },
    { name: "Python", color: "#4b8bbe", iconName: "Python" },
    { name: "JavaScript", color: "#f7df1e", iconName: "JavaScript" },
    { name: "PHP", color: "#777bb4", iconName: "PHP" },
    { name: "R", color: "#276dc3", iconName: "R" },
    { name: "Solidity", color: "#363636", iconName: "Solidity" },
  ],
  frontend: [
    { name: "HTML5", color: "#e34f26", iconName: "HTML5" },
    { name: "CSS3", color: "#1572b6", iconName: "CSS3" },
    { name: "React", color: "#61dafb", iconName: "React" },
    { name: "React Router", color: "#ca4245", iconName: "ReactRouter" },
    { name: "Remix", color: "#000000", iconName: "Remix" },
    { name: "Bootstrap", color: "#7952b3", iconName: "Bootstrap" },
    { name: "Flutter", color: "#02569b", iconName: "Flutter" },
  ],
  frameworks: [
    { name: "Spring", color: "#6db33f", iconName: "Spring" },
    { name: "Spring Boot", color: "#6db33f", iconName: "SpringBoot" },
    { name: "Java Servlet", color: "#e76f00", iconName: "Java" },
    { name: "MVC", color: "#e76f00", iconName: "Java" },
    { name: "Vite", color: "#646cff", iconName: "Vite" },
  ],
  databases: [
    { name: "MySQL", color: "#4479a1", iconName: "MySQL" },
    { name: "PostgreSQL", color: "#336791", iconName: "PostgreSQL" },
    { name: "SQLite", color: "#003b57", iconName: "SQLite" },
    { name: "Firebase", color: "#ffca28", iconName: "Firebase" },
    { name: "Supabase", color: "#3ecf8e", iconName: "Supabase" },
  ],
  tools: [
    { name: "Git", color: "#f05032", iconName: "Git" },
    { name: "GitHub", color: "#181717", iconName: "GitHub" },
    { name: "GitHub Actions", color: "#2088ff", iconName: "GitHubActions" },
    { name: "AWS", color: "#ff9900", iconName: "AWS" },
    { name: "Vercel", color: "#000000", iconName: "Vercel" },
    { name: "Jira", color: "#0052cc", iconName: "Jira" },
    { name: "Apache", color: "#d22128", iconName: "Apache" },
    { name: "Maven", color: "#c71a36", iconName: "Maven" },
    { name: "JWT", color: "#000000", iconName: "JWT" },
    { name: "Web3.js", color: "#f16822", iconName: "Web3" },
  ],
  design: [
    { name: "Figma", color: "#f24e1e", iconName: "Figma" },
    { name: "Canva", color: "#00c4cc", iconName: "Canva" },
  ],
  other: [
    { name: "Cisco", color: "#1ba0d7", iconName: "Cisco" },
  ],
};

// Flatten for backward compatibility
export const technologies = Object.values(techCategories).flat();

export const experiences = [
  {
    title: "Software Engineer Intern",
    company_name: "NETS Malaysia",
    date: "Jan 2026 – Jul 2026",
    points: [
      "Onsite internship at NETS Malaysia.",
    ],
  },
  {
    title: "Software Engineer Intern",
    company_name: "Revenue Group Berhad",
    date: "Nov 2023 – Jan 2024",
    points: [
      "Developed backend services using Spring Boot.",
      "Implemented AES data encryption pipelines for secure transactions.",
      "Managed secure payment updates and database optimizations.",
    ],
  },
];

export const education = [
  {
    school: "TAR UMT",
    degree: "Bachelor of Software Engineering",
    grade: "CGPA: 3.95",
    achievements: ["3× President's List", "2× Dean's List"],
    date: "Graduated",
  },
  {
    school: "TAR UMT",
    degree: "Diploma in Information Technology",
    grade: "CGPA: 3.88",
    achievements: [],
    date: "Graduated",
  },
];

export const projects = [
  {
    name: "Car Booking System",
    description: "Cross-platform mobile and web application built with Flutter that allows users to browse, select, and book vehicles. Features include Firebase authentication, car browsing with detailed information, date selection for pick-up and drop-off, booking management, and complete booking history tracking.",
    tags: [
      { name: "flutter", color: "blue-text-gradient" },
      { name: "dart", color: "green-text-gradient" },
      { name: "firebase", color: "pink-text-gradient" },
      { name: "mobile-app", color: "blue-text-gradient" },
    ],
    source_code_link: "https://github.com/WAIHONGGR/Car-Booking-System",
  },
  {
    name: "Donation System (ADT)",
    description: "Abstract Data Type (ADT) algorithm project for building a donation system. This project demonstrates advanced data structure implementation, algorithm design, and efficient data management techniques for handling donation operations.",
    tags: [
      { name: "java", color: "blue-text-gradient" },
      { name: "algorithm", color: "green-text-gradient" },
      { name: "data-structures", color: "pink-text-gradient" },
      { name: "adt", color: "blue-text-gradient" },
    ],
    source_code_link: "https://github.com/WAIHONGGR/BACS2063-ADT",
  },
  {
    name: "Portfolio V1",
    description: "3D Animated portfolio website with React Three Fiber. Features smooth animations, interactive 3D elements, and a modern dark theme with neon accents.",
    tags: [
      { name: "react", color: "blue-text-gradient" },
      { name: "threejs", color: "green-text-gradient" },
      { name: "tailwind", color: "pink-text-gradient" },
    ],
    source_code_link: "https://github.com/",
  },
];

export const certificates = [
  {
    name: "AWS Academy Graduate - Cloud Foundations",
    issuer: "AWS Academy",
    type: "Training Badge",
    date: "2024",
    description: "Cloud Foundations training badge from AWS Academy",
  },
  {
    name: "CISCO IT Essentials: PC Hardware and Software",
    issuer: "CISCO",
    type: "Certification",
    date: "2024",
    description: "Fundamental IT skills in PC hardware and software",
  },
  {
    name: "CISCO CCNAv7: Introduction to Networks",
    issuer: "CISCO",
    type: "Certification",
    date: "2024",
    description: "CCNA certification covering network fundamentals",
  },
  {
    name: "JomHack Varsity Challenge 2025",
    issuer: "JomHack",
    type: "Competition",
    date: "2025",
    description: "Participated in JomHack Varsity Challenge 2025",
  },
  {
    name: "Codenection 2025",
    issuer: "Codenection",
    type: "Competition/Event",
    date: "2025",
    description: "Participated in Codenection 2025",
  },
];

export const personalInfo = {
  name: "Yap Wai Hong",
  role: "Software Engineer",
  location: "Kuala Lumpur, Malaysia",
  email: "waihonggt@gmail.com",
  phone: "+6011-6178-1003",
  linkedin: "https://www.linkedin.com/in/yap-wai-hong-4a023133a/",
};

