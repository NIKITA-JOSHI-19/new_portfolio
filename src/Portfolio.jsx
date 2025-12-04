// src/Portfolio.jsx
import React from "react";
import { motion } from "framer-motion";
import {
  Github,
  Linkedin,
  Mail,
  FileDown,
  MapPin,
  Award,
  Code2,
  Cpu,
  Globe,
  Layers,
  GraduationCap,
  Star,
  BarChart3,
} from "lucide-react";

/* ====== PROFILE & DATA ====== */
const LINKS = {
  linkedin: "https://www.linkedin.com/in/nikita-joshi-291316296",
  github: "https://github.com/NIKITA-JOSHI-19",
  email: "mailto:nikitajoshi19092005@gmail.com",
  resume: "/Nikita_Joshi_Resume.pdf",
};

const PROFILE = {
  name: "Nikita Joshi",
  tagline: "B.Tech CSE (2026) · Technology & Design Enthusiast · Data-Driven Innovator",
  location: "Dehradun, India (Open to relocate)",
  summary:
    "B.Tech Computer Science student at Graphic Era Hill University (CGPA 8.52/10). Passionate about blending design thinking, data analytics, and technology to create impactful digital experiences. Skilled in data visualization, creative design, and full-stack development with a keen interest in business intelligence and innovation — aligning with Protiviti’s vision of technology-enabled problem solving and creative transformation.",
};

const PROJECTS = [
  {
    title: "Fake News Detection System",
    desc:
      "Developed a machine learning model to classify news articles as fake or real using Logistic Regression and TF-IDF vectorization. Applied NLP preprocessing and deployed a Streamlit web app for real-time fake news prediction.",
    stack: ["Python", "NLP", "scikit-learn", "Streamlit"],
    icon: Cpu,
  },
  {
    title: "Data Insights Dashboard",
    desc:
      "Built a business analytics dashboard using MERN stack and Chart.js for visualizing KPIs like revenue, customer growth, and sales. Integrated APIs for real-time data updates and used React for interactive visualizations.",
    stack: ["React", "Node.js", "Express", "MongoDB", "Chart.js"],
    icon: BarChart3,
  },
  {
    title: "Doctor Appointment Booking System",
    desc:
      "Full-stack platform allowing patients to book, modify, and cancel doctor appointments online. Implemented authentication, scheduling, and data management using PHP and MySQL for seamless healthcare coordination.",
    stack: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],
    icon: Globe,
  },
  {
    title: "Weather Dashboard",
    desc:
      "Developed an interactive weather dashboard using OpenWeatherMap API to display real-time forecasts, temperature, humidity, and wind speed. Focused on UI responsiveness and enhanced visualization.",
    stack: ["HTML", "CSS", "JavaScript", "OpenWeather API"],
    icon: Globe,
  },
  {
    title: "Disk Scheduling Simulator",
    desc:
      "Interactive visualization tool for disk scheduling algorithms such as FCFS, SSTF, SCAN, C-SCAN, LOOK, and C-LOOK. Implemented using C++ for algorithm logic and JavaScript Canvas for dynamic visualization.",
    stack: ["C++", "JavaScript", "HTML", "CSS"],
    icon: Code2,
  },
  {
    title: "Source-to-Source Translator (C→Python)",
    desc:
      "Compiler-style translator that converts C programs to Python using lexical analysis and parsing. Integrated Flask frontend for online code conversion and syntax highlighting.",
    stack: ["C++", "Flex/Bison", "Flask", "Python"],
    icon: Layers,
  },
];

const SKILLS = {
  Languages: ["C", "C++", "Java", "Python", "HTML", "CSS", "JavaScript"],
  "Developer Tools": [
    "Git",
    "Docker",
    "VS Code",
    "Google Colab",
    "Ubuntu",
    "GCP",
    "Jupyter Notebook",
    "AWS",
    "Power BI",
    "Tableau",
    "Figma",
  ],
  Databases: ["SQL", "MongoDB"],
  Technologies: [
    "React",
    "Node.js",
    "Express",
    "Flask",
    "TensorFlow",
    "Next.js",
    "REST APIs",
    "Chart.js",
  ],
  "Core Competencies": [
    "Web Development",
    "Data Visualization",
    "Business Analytics",
    "UI/UX Design",
    "Machine Learning",
    "Cloud Computing",
    "Cybersecurity",
    "Problem Solving",
  ],
};

const EDUCATION = [
  {
    degree: "B.Tech in Computer Science & Engineering",
    institute: "Graphic Era Hill University, Dehradun",
    period: "Aug 2022 – Present",
    highlights: ["CGPA: 8.52 / 10.0"],
  },
  {
    degree: "12th, CBSE",
    institute: "Oakland Public School, Lohaghat",
    period: "2022",
    highlights: ["Percentage: 86.4%"],
  },
  {
    degree: "10th, CBSE",
    institute: "Mallikarjun Public School, Lohaghat",
    period: "2020",
    highlights: ["Percentage: 91.3%"],
  },
];

const ACHIEVEMENTS = [
  "Completed a virtual internship with SmartBridge Salesforce (2025), gaining hands-on experience in CRM and client data management.",
  "Active volunteer in the National Service Scheme (NSS) — contributed to community awareness and social programs.",
  "Secured 1st position in a district-level Quiz Competition.",
  "Recognized as a CBSE Merit Holder and awarded academic scholarship.",
  "Earned NPTEL certifications in C Programming, Assembly Language, and Cybersecurity.",
  "Participated in multiple hackathons and data visualization challenges.",
];

const fadeIn = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45 } },
};

const Tag = ({ children }) => (
  <span className="inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium bg-white/50">
    {children}
  </span>
);

const StackList = ({ stack }) => (
  <p className="mt-2 text-sm text-gray-700">
    <strong>Tech Stack:</strong> {stack.join(", ")}
  </p>
);

const SkillList = ({ skills }) => (
  <p className="mt-2 text-sm text-gray-700">{skills.join(", ")}</p>
);

const SectionTitle = ({ icon: Icon, title, subtitle }) => (
  <div className="mb-6 flex items-center gap-3">
    <Icon className="h-6 w-6 text-blue-600" />
    <div>
      <h2 className="text-xl font-semibold leading-tight">{title}</h2>
      {subtitle && <p className="text-sm text-gray-600">{subtitle}</p>}
    </div>
  </div>
);

export default function Portfolio() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <section className="mx-auto w-full max-w-6xl px-4 pb-10 pt-12">
        <motion.div
          initial="hidden"
          animate="show"
          variants={fadeIn}
          className="rounded-2xl border bg-white p-6 md:p-10 shadow-sm"
        >
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="max-w-2xl">
              <div className="mb-3 inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs">
                <MapPin className="h-3.5 w-3.5" /> {PROFILE.location}
              </div>
              <h1 className="text-3xl font-bold md:text-5xl">{PROFILE.name}</h1>
              <p className="mt-2 text-base text-gray-700 md:text-lg">
                {PROFILE.tagline}
              </p>
              <p className="mt-4 text-sm md:text-base text-gray-700">
                {PROFILE.summary}
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  className="inline-flex items-center gap-2 rounded-md border px-4 py-2 text-sm hover:bg-gray-100"
                  href={LINKS.resume}
                  target="_blank"
                  rel="noreferrer"
                >
                  <FileDown className="h-4 w-4" /> Resume
                </a>
                <a
                  className="inline-flex items-center gap-2 rounded-md border px-4 py-2 text-sm hover:bg-gray-100"
                  href={LINKS.linkedin}
                  target="_blank"
                  rel="noreferrer"
                >
                  <Linkedin className="h-4 w-4" /> LinkedIn
                </a>
                <a
                  className="inline-flex items-center gap-2 rounded-md border px-4 py-2 text-sm hover:bg-gray-100"
                  href={LINKS.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  <Github className="h-4 w-4" /> GitHub
                </a>
                <a
                  className="inline-flex items-center gap-2 rounded-md px-4 py-2 text-sm hover:bg-gray-100"
                  href={LINKS.email}
                >
                  <Mail className="h-4 w-4" /> Email
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* ==== Projects ==== */}
      <section className="mx-auto w-full max-w-6xl px-4 py-8">
        <SectionTitle icon={Code2} title="Projects" subtitle="Highlighted Work" />
        <div className="grid gap-4 md:grid-cols-2">
          {PROJECTS.map((p) => (
            <div
              key={p.title}
              className="rounded-2xl border bg-white p-6 shadow-sm"
            >
              <div className="flex items-start gap-3">
                <p.icon className="mt-1 h-5 w-5 text-blue-600" />
                <div>
                  <h3 className="text-lg font-semibold">{p.title}</h3>
                  <p className="mt-1 text-sm text-gray-600">{p.desc}</p>
                  <StackList stack={p.stack} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ==== Skills ==== */}
      <section className="mx-auto w-full max-w-6xl px-4 py-8">
        <SectionTitle icon={Award} title="Technical Skills" />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {Object.entries(SKILLS).map(([group, arr]) => (
            <div
              key={group}
              className="rounded-2xl border bg-white p-5 shadow-sm"
            >
              <p className="mb-2 text-xs font-semibold uppercase text-gray-500">
                {group}
              </p>
              <SkillList skills={arr} />
            </div>
          ))}
        </div>
      </section>

      {/* ==== Education ==== */}
      <section className="mx-auto w-full max-w-6xl px-4 py-8">
        <SectionTitle icon={GraduationCap} title="Education" />
        <div className="grid gap-4 md:grid-cols-2">
          {EDUCATION.map((e) => (
            <div
              key={e.degree}
              className="rounded-2xl border bg-white p-5 shadow-sm"
            >
              <h3 className="font-semibold">{e.degree}</h3>
              <p className="text-sm text-gray-600">
                {e.institute} · {e.period}
              </p>
              <ul className="mt-2 list-disc pl-5 text-sm">
                {e.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* ==== Achievements ==== */}
      <section className="mx-auto w-full max-w-6xl px-4 py-8">
        <SectionTitle icon={Star} title="Achievements & Responsibilities" />
        <div className="rounded-2xl border bg-white p-5 shadow-sm">
          <ul className="list-disc pl-5 text-sm">
            {ACHIEVEMENTS.map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* ==== Footer ==== */}
      <footer className="mx-auto w-full max-w-6xl px-4 py-10 text-center text-sm text-gray-600">
        © {new Date().getFullYear()} {PROFILE.name}. Built with ❤️ using React &
        Tailwind.
      </footer>
    </div>
  );
}
