export const developer = {
  name: "Arunkumar P",
  role: "Full-Stack / Backend Developer",
  location: "Chennai, India",
  phone: "+91-9342804230",
  email: "arunkumar.palaniselvam.s@gmail.com",
  linkedin: "https://linkedin.com/in/arunkumar-palaniselvam",
  github: "https://github.com/Arunkumar3624",
  summary:
    "Backend-focused Software Developer with experience building secure, database-driven systems using Django, REST APIs, MySQL, MongoDB, Java, and React. Built production-style EMS and LRMS systems with authentication, RBAC, and performance optimization."
};

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" }
];

export const skills = [
  {
    category: "Languages",
    items: [
      { name: "Python", level: 90 },
      { name: "Java", level: 83 },
      { name: "JavaScript", level: 80 },
      { name: "SQL", level: 88 }
    ]
  },
  {
    category: "Frameworks",
    items: [
      { name: "Django", level: 91 },
      { name: "Django REST Framework", level: 88 },
      { name: "React", level: 79 }
    ]
  },
  {
    category: "Databases",
    items: [
      { name: "MySQL", level: 87 },
      { name: "MongoDB", level: 82 }
    ]
  },
  {
    category: "Practices & Tools",
    items: [
      { name: "REST APIs", level: 90 },
      { name: "JWT Authentication", level: 88 },
      { name: "RBAC", level: 86 },
      { name: "Git & Postman", level: 84 }
    ]
  }
];

export const projects = [
  {
    title: "Employee Management System (EMS)",
    url: "https://github.com/Arunkumar3624",
    stack: ["Django", "DRF", "MySQL", "JWT", "RBAC"],
    highlights: [
      "Designed and shipped 20+ REST APIs for complete employee lifecycle management.",
      "Implemented JWT authentication and role-based access control for secure workflows.",
      "Built a normalized MySQL schema and optimized critical queries for 40% faster retrieval."
    ]
  },
  {
    title: "Learning Resource Management System (LRMS)",
    url: "https://github.com/Arunkumar3624",
    stack: ["Java", "MongoDB", "RBAC", "Indexing"],
    highlights: [
      "Engineered document-driven backend using Java + MongoDB for scalable content management.",
      "Implemented secure upload/download pipeline with protected resource access.",
      "Enabled role-based publishing and indexed search for faster resource discovery."
    ]
  }
];

export const education = [
  {
    degree: "B.E Electrical & Electronics Engineering",
    timeline: "2021 - 2025",
    score: "CGPA: 8.1"
  }
];

export const certifications = [
  "REST API Design & Integration",
  "Secure Authentication Flows",
  "Database Schema Optimization"
];

export const languages = ["English (Fluent)", "Tamil (Fluent)"];
