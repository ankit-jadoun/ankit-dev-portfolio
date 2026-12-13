export const profile = {
  name: "Ankit Jadoun",
  firstName: "Ankit",
  role: "Full Stack Developer",
  location: "Hathras, Uttar Pradesh",
  email: "ankitjadoun360@gmail.com",
  phone: "+91 7906232183",
  bio: "Full Stack Developer with 6+ months of industry experience building production-ready applications with MERN, Next.js, and TypeScript. I focus on secure APIs, real-time features, payment integrations, and reliable cloud deployments, with an eye for maintainable architecture and performance. Currently pursuing an MCA.",
  availability: "Open to opportunities",
  resumePath: "/Ankit_Jadoun_Full_Stack_Developer_Resume.pdf"
};

export const navItems = [
  { label: "About", href: "#about" }, { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" }, { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" }, { label: "Certificates", href: "#certificates" },
  { label: "Contact", href: "#contact" }
];

export const skills = [
  { category: "Frontend", items: ["React.js", "Next.js", "TypeScript", "JavaScript ES6+", "Redux Toolkit", "HTML5", "CSS3", "Tailwind CSS", "Responsive design"] },
  { category: "Backend", items: ["Node.js", "Express.js", "RESTful APIs", "JWT authentication", "Socket.IO", "Role-based access", "Multer", "Stripe", "Razorpay"] },
  { category: "Databases", items: ["MongoDB", "Mongoose", "MySQL", "PostgreSQL", "Redis"] },
  { category: "Tools & Cloud", items: ["Git & GitHub", "Postman", "Cloudinary", "AWS (EC2, CloudFront)", "Nginx", "Linux", "SSL/TLS & HTTPS", "Docker & Compose", "PM2", "Vercel", "Render", "Firebase"] }
];

export const experience = [{
  role: "Full Stack Developer Intern",
  company: "HSR Hi-Tech Solutions",
  period: "July 2026 — Present",
  description: "Engineered scalable web application features with React.js, Node.js, and MongoDB, with a focus on modular architecture and maintainable code.",
  highlights: [
    "Built scalable full-stack features using React.js, Node.js, and MongoDB.",
    "Organized application code into reusable components and maintainable modules.",
    "Designed and integrated REST APIs with secure authentication, role-based access, and server-side validation.",
    "Optimized MongoDB queries with indexing and pagination to improve response times.",
    "Collaborated on feature integration, code reviews, technical issue resolution, and coordinated delivery."
  ]
}];

export const projects = [
  {
    number: "01",
    title: "Workforce Management Platform",
    category: "HR & Employee Operations",
    previewLabel: "PEOPLE / OPERATIONS",
    image: "/images/projects/workforce-preview.webp",
    description: "A centralized HRMS for employee records and lifecycle workflows, with role-based access for HR teams, managers, and employees.",
    highlights: ["Recruitment & onboarding", "Attendance, leave & payroll", "Real-time notifications"],
    engineering: "Modular backend and protected REST APIs, with Cloudinary document handling; deployed on Vercel and Render.",
    stack: ["Next.js", "TypeScript", "Node.js", "Express.js", "MongoDB", "Mongoose", "Socket.IO", "Cloudinary", "JWT", "Tailwind CSS"],
    tone: "lavender",
    icon: "workforce",
    github: "https://github.com/ankit-jadoun/workforce-management-platform",
    demo: "https://workforce-management-platform-liard.vercel.app/"
  },
  {
    number: "02",
    title: "Morrow Market",
    category: "Multi-Vendor Commerce",
    previewLabel: "MARKET / CATALOG",
    image: "/images/projects/morrow-market-preview.webp",
    description: "A multi-vendor marketplace where customers discover and track orders while sellers manage products, inventory, and store operations.",
    highlights: ["Buyer, seller & admin dashboards", "Search, variants & order tracking", "COD, Razorpay & Stripe"],
    engineering: "Payment verification and server-side price and stock checks; deployed on Northflank.",
    stack: ["React.js", "Vite", "Redux Toolkit", "Node.js", "Express.js", "MongoDB", "Mongoose", "JWT", "Cloudinary", "Razorpay", "Stripe", "Tailwind CSS"],
    tone: "mint",
    icon: "market",
    github: "https://github.com/ankit-jadoun/morrow-market",
    demo: "https://site--morrow-market--qwrdm8zqkx7m.code.run/"
  },
  {
    number: "03",
    title: "DevConnect",
    category: "Developer Networking",
    previewLabel: "COMMUNITY / FEED",
    image: "/images/projects/devconnect-preview.webp",
    description: "A professional network for developers to present their skills, explore peers, and build meaningful connections through a personalized feed.",
    highlights: ["Developer profiles & skills", "Personalized activity feed", "Connection request workflows"],
    engineering: "HTTP-only JWT authentication and protected APIs; deployed on AWS EC2 with Nginx, PM2, and Let's Encrypt SSL.",
    stack: ["React.js", "Node.js", "Express.js", "MongoDB", "Mongoose", "JWT", "bcrypt", "REST APIs", "JavaScript"],
    tone: "peach",
    icon: "network",
    github: "https://github.com/ankit-jadoun/DevConnect",
    demo: "https://devconnect-app.duckdns.org/login"
  }
];

export const education = [
  { degree: "Master of Computer Applications", subject: "MCA", school: "Amity University, Noida", year: "2025 — 2027" },
  { degree: "Bachelor of Science", subject: "B.Sc.", school: "Raja Mahendra Pratap Singh University, Aligarh", year: "2021 — 2025" }
];

export const certifications = [
  {
    title: "AI Agent Hackathon",
    issuer: "IIM Nagpur · Unstop",
    year: "2025",
    kind: "Hackathon",
    url: "https://unstop.com/certificate-preview/663f8e09-fb86-418e-9cce-72962bf449af"
  },
  {
    title: "Code Slayer 2K25",
    issuer: "NIT Delhi · Unstop",
    year: "2025",
    kind: "Competition",
    url: "https://unstop.com/certificate-preview/7c5e99c7-389f-467f-88fb-5a23bc9fcaca"
  },
  {
    title: "Azure AI Essentials",
    issuer: "Microsoft · LinkedIn Learning",
    year: "2026",
    kind: "Certification",
    url: "https://www.linkedin.com/learning/certificates/65d3c806c183140a7db4f1a553bd8c98fefafab1119af694531171db7b063b80"
  }
];

export const socials = {
  github: "https://github.com/ankit-jadoun",
  linkedin: "https://www.linkedin.com/in/ankit-jadoun-412185370",
  email: "mailto:ankitjadoun360@gmail.com"
};
