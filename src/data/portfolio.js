export const heroData = {
  name: "Rudra Patel",
  firstName: "RUDRA",
  lastName: "PATEL",
  role: "Frontend Developer & Web Enthusiast",
  description:
    "I enjoy turning ideas into thoughtful digital experiences through code, interaction and design.",
  location: "Gujarat, India",
};

export const aboutData = {
  heading: "A little about me.",
  paragraphs: [
    "I’m a 2025 B.Tech Computer Science Engineering graduate from Gujarat, India, with industry experience from my Frontend Developer Internship at SIYA Infotech Solutions in Ahmedabad.",
    "I enjoy building useful, responsive, and visually thoughtful web applications focusing on frontend development, web design, interactive experiences, and modern web technologies.",
  ],
  details: [
    {
      label: "Education",
      title: "B.Tech in Computer Science Engineering",
      meta: "Graduated in 2025",
    },
    {
      label: "Internship",
      title: "Frontend Developer Intern",
      meta: "SIYA Infotech Solutions, Ahmedabad · December 2024 – March 2025",
    },
    {
      label: "Interests",
      title: "Frontend Development & Web Design",
      meta: "Interactive experiences and modern web technologies",
    },
    {
      label: "Location",
      title: "Gujarat, India",
      meta: "Available for frontend roles and web projects",
    },
  ],
};

export const skillCategories = [
  {
    title: "Frontend",
    items: [
      "HTML",
      "CSS",
      "JavaScript",
      "React.js",
      "Next.js",
      "Tailwind CSS",
    ],
  },
  {
    title: "Backend & Database",
    items: ["Node.js", "MongoDB", "Supabase", "PostgreSQL", "SQL"],
  },
  {
    title: "Animation & Interaction",
    items: ["GSAP", "ScrollTrigger", "Framer Motion"],
  },
  {
    title: "Tools & Platforms",
    items: ["Git", "GitHub", "Vercel", "Netlify"],
  },
];

export const projectsData = [
  {
    slug: "applytrack",
    title: "ApplyTrack",
    category: "Full-Stack Web Application",
    summary:
      "A full-stack job application tracker that helps users organize, manage and monitor their job applications.",
    tech: [
      "React",
      "Vite",
      "JavaScript",
      "Tailwind CSS",
      "Supabase",
      "PostgreSQL",
      "Recharts",
    ],
    liveUrl: "https://applytrack-phi.vercel.app/",
    repoUrl: "https://github.com/rudra-123-patel/ApplyTrack",
    image: "/projects/applytrack-preview.png",
    imageAlt:
      "Screenshot of the ApplyTrack dashboard showing application overview metrics, status distribution chart, monthly submissions chart, and recent applications table",
  },
  {
    slug: "previous-portfolio",
    title: "Previous Portfolio",
    category: "Portfolio Website",
    summary:
      "My earlier personal portfolio showcasing my frontend development and web design work.",
    tech: [
      "React",
      "Vite",
      "JavaScript",
      "Tailwind CSS",
      "GSAP",
      "Framer Motion",
    ],
    liveUrl: "https://rudrapateldev.netlify.app/",
    repoUrl: "https://github.com/rudra-123-patel/rudrapatel",
    image: "/projects/previous-portfolio.png",
    imageAlt:
      "Screenshot of Rudra Patel's previous personal portfolio hero section",
  },
  {
    slug: "funtodo",
    title: "FunToDo",
    category: "Interactive Web App",
    summary:
      "A task management application designed to organize tasks through an interactive workspace.",
    tech: ["React", "Vite", "JavaScript", "Tailwind CSS", "Framer Motion"],
    liveUrl: "https://toodoofun.netlify.app/",
    repoUrl: "https://github.com/rudra-123-patel/ToDo",
    image: "/projects/funtodo.png",
    imageAlt:
      "Screenshot of the FunToDo application showing draggable task cards and an Add Task button",
  },
];

export const experienceData = [
  {
    company: "SIYA Infotech Solutions",
    role: "Frontend Developer Intern",
    location: "Ahmedabad, Gujarat",
    period: "December 2024 – March 2025",
    summary:
      "Completed a frontend development internship focused on building responsive user interfaces and practical web experiences in a professional development environment.",
  },
];

export const contactData = {
  heading: "Let’s connect.",
  description:
    "If you’re looking to collaborate on a web project, discuss an opportunity, or just want to say hello, feel free to get in touch.",
};
