import React from 'react';
import { 
  Terminal, 
  Cpu, 
  BrainCircuit, 
  Database, 
  Award, 
  MapPin, 
  Stethoscope,
  ChevronRight, 
  Mail,
  FileText,
  Briefcase,
  GraduationCap,
  Activity,
  Globe
} from 'lucide-react';

// ==========================================
// CUSTOM BRAND ICONS (Since Lucide removed them)
// ==========================================

const GithubIcon = ({ size = 24, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.2c3-.3 6-1.5 6-6.5a5.5 5.5 0 0 0-1.5-3.8 5.5 5.5 0 0 0-.1-3.8s-1.2-.4-3.9 1.4a12.8 12.8 0 0 0-7 0C6.2 1.2 5 1.6 5 1.6a5.5 5.5 0 0 0-.1 3.8A5.5 5.5 0 0 0 3 9.2c0 5 3 6.2 6 6.5a4.8 4.8 0 0 0-1 3.2v4"></path>
    <path d="M9 18c-4.5 1.6-5-2.5-7-3"></path>
  </svg>
);

const LinkedinIcon = ({ size = 24, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
    <rect x="2" y="9" width="4" height="12"></rect>
    <circle cx="4" cy="4" r="2"></circle>
  </svg>
);

// ==========================================
// DATA CONFIGURATION
// ==========================================

const PERSONAL_INFO = {
  name: "Ongsa Raksalam",
  role: "AI & IoT Engineer",
  summary: "Third-year ICT student majoring in Artificial Intelligence at Mahidol University. I specialize in applied AI workflows, computer vision, and LLM-based systems. I build data-driven solutions to automate repetitive tasks and support real-world decision-making.",
  email: "ongsaraks@gmail.com",
  github: "https://github.com/ongsaraks",
  linkedin: "https://www.linkedin.com/in/ongsa-raksalam/",
  resumeLink: "/Ongsa_Raksalam_CV.pdf" // Replace with actual PDF link
};

const EXPERIENCE = [
  {
    id: 1,
    role: "AI Research Intern",
    company: "National Central University (NCU), Taiwan",
    project: "Penghu Tourism Recommendation System",
    date: "July 2025",
    description: "Developed an LLM-powered conversational AI tourism assistant utilizing Python, NLP, and the Typhoon API.",
    impact: "Reduced users' trip planning time and centralized travel data by integrating location-specific queries, nearby search, car rental info, and personalized travel suggestions.",
    githubUrl: "https://github.com/ongsaraks"
  }
];

const EDUCATION = [
  {
    id: 1,
    degree: "B.S. in Information and Communication Technology",
    school: "Mahidol University (International Program)",
    date: "Aug 2023 - Present",
    details: "Major Track: Artificial Intelligence | GPA: 3.49/4.00"
  },
  {
    id: 2,
    degree: "High School Diploma (Arts-Math)",
    school: "Saint Theresa School",
    date: "Graduated Mar 2023",
    details: "GPA: 3.88/4.00 | Second-Class Honours Equivalent"
  }
];

const SKILLS = [
  { category: "Languages", items: ["Python", "Java", "C", "SQL (MySQL)", "Arduino"] },
  { category: "ML/AI Frameworks", items: ["PyTorch", "TensorFlow", "YOLO (v5-v8)", "Scikit-Learn", "Deepface"] },
  { category: "IoT & Edge Computing", items: ["Raspberry Pi", "ESP32", "MQTT", "Node-RED", "ThingSpeak", "Wireshark"] },
  { category: "Tools & APIs", items: ["Docker", "Git", "Linux", "Typhoon (Thai LLM)", "OpenAI GPT", "Flask", "MATLAB"] }
];

const PROJECTS_AND_AWARDS = [
  {
    id: 1,
    title: "Smart Hospital Voice-AI System",
    badge: "🏆 1st Prize Winner",
    context: "AI Innovation for Smart Hospital Hackathon 2025",
    description: "Replaced manual paper feedback forms at Siriraj Hospital with a voice-enabled AI agent using few-shot prompting, speech-to-text, and the Typhoon API.",
    tech: ["Typhoon API", "Flask", "NLP", "TTS/STT"],
    icon: Award,
    githubUrl: "https://github.com/ongsaraks"
  },
  {
    id: 2,
    title: "Healthcare IoT Accessibility (Edge OCR)",
    badge: "🥇 Gold Medal",
    context: "Healthcare IoT Innovation Solution Challenge 2026",
    description: "Built an IoT accessibility system capturing product labels with ESP32-CAM, performing backend OCR, and providing LLM-summarized audio feedback for users.",
    tech: ["ESP32-CAM", "OCR", "LLMs", "HTTP/TTS"],
    icon: Cpu,
    githubUrl: "https://github.com/ongsaraks"
  },
  {
    id: 3,
    title: "Drone Detection & Localization",
    badge: "🥈 Silver Medal",
    context: "Top Gun Rally #19 Defence Innovation",
    description: "Developed a drone detection and tracking system using YOLO and machine learning regression to predict latitude/longitude for border security and surveillance.",
    tech: ["YOLO", "MATLAB", "Raspberry Pi", "Regression"],
    icon: MapPin,
    githubUrl: "https://github.com/ongsaraks"
  },
  {
    id: 4,
    title: "Alveolar Artery Detection in CBCT",
    badge: "🥈 2nd Prize Winner",
    context: "MUICT Hackathon Competition 2024",
    description: "Developed a PyTorch AI model to assist doctors in identifying alveolar arteries, tuning hyperparameters to provide surgeons with precise anatomical information.",
    tech: ["PyTorch", "Computer Vision", "Medical AI"],
    icon: Stethoscope,
    githubUrl: "https://github.com/ongsaraks"
  },
  {
    id: 5,
    title: "Acoustic Predictive Maintenance",
    badge: "Edge AI / IoT",
    context: "Industrial Automation (Sriracha)",
    description: "Deployed an anomaly detection system for industrial metal stamping dies using edge computing. Designed communication flow between hardware, server, and AI.",
    tech: ["Raspberry Pi", "MATLAB", "Linux", "Bash"],
    icon: Activity,
    githubUrl: "https://github.com/ongsaraks"
  },
  {
    id: 6,
    title: "Facial Recognition Auth Workflow",
    badge: "Computer Vision",
    context: "Security & Biometrics",
    description: "Enhanced security by eliminating password vulnerabilities through a face-based user authentication system utilizing robust face detection and identity comparison.",
    tech: ["YOLO", "DeepFace", "Python"],
    icon: BrainCircuit,
    githubUrl: "https://github.com/ongsaraks"
  },
  {
    id: 7,
    title: "Inventory Management Automation",
    badge: "Computer Vision",
    context: "Process Optimization",
    description: "Reduced manual human labor by developing an object detection model to classify and count inventory items, heavily utilizing data augmentation.",
    tech: ["YOLO", "Streamlit", "CV"],
    icon: Database,
    githubUrl: "https://github.com/ongsaraks"
  }
];

// ==========================================
// REACT COMPONENTS
// ==========================================

const NavBar = () => (
  <nav className="fixed w-full top-0 z-50 bg-gradient-to-b from-[#050505]/95 to-[#050505]/70 backdrop-blur-xl border-b border-cyan-500/20 transition-all">
    <div className="max-w-7xl mx-auto px-8 py-4 flex justify-between items-center">
      <div className="font-bold text-2xl text-white tracking-tight flex items-center font-mono hover:scale-105 transition-transform cursor-default drop-shadow-lg">
        <span className="text-cyan-400">&lt;/&nbsp;</span>Ongsa<span className="text-cyan-400">&gt;</span>
      </div>
      <div className="hidden md:flex space-x-8 text-sm font-medium text-slate-300">
        <a href="#work" className="hover:text-cyan-400 transition-colors">Work</a>
        <a href="#experience" className="hover:text-cyan-400 transition-colors">Experience</a>
        <a href="#skills" className="hover:text-cyan-400 transition-colors">Skills</a>
      </div>
      <a href={PERSONAL_INFO.resumeLink} className="flex items-center gap-2 text-sm font-semibold text-white bg-gradient-to-r from-cyan-500/20 to-blue-500/20 hover:from-cyan-500/40 hover:to-blue-500/40 border border-cyan-500/30 px-5 py-2.5 rounded-full transition-all">
        <FileText size={16} /> <span className="hidden sm:inline">CV</span>
      </a>
    </div>
  </nav>
);

const Hero = () => (
  <section className="relative pt-28 pb-12 overflow-hidden bg-gradient-to-b from-[#050505] via-[#0a0a0a] to-[#050505]">
    {/* Enhanced Glowing Background Orbs */}
    <div className="absolute top-20 left-1/3 w-[500px] h-[500px] bg-blue-600/25 rounded-full blur-[140px] pointer-events-none animate-pulse"></div>
    <div className="absolute -bottom-40 right-1/4 w-[500px] h-[500px] bg-cyan-600/20 rounded-full blur-[140px] pointer-events-none"></div>
    <div className="absolute top-1/2 left-0 w-96 h-96 bg-purple-600/15 rounded-full blur-[120px] pointer-events-none"></div>
    
    <div className="max-w-7xl mx-auto px-8 relative z-10">
      {/* Text Content */}
      <div className="space-y-6 max-w-3xl">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-sm font-medium backdrop-blur-sm">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
          </span>
          Based in Bangkok, Thailand
        </div>
        <h1 className="text-5xl md:text-6xl font-extrabold text-white tracking-tight leading-[1.15]">
          {/* Building <br /> */}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-400 to-teal-300">
            About Me
          </span>
          {/* <br /> & workflows. */}
        </h1>
        <p className="text-lg text-slate-300 leading-relaxed max-w-xl font-light">
          {PERSONAL_INFO.summary}
        </p>
        <div className="flex flex-wrap gap-3 pt-4">
          <a href="#work" className="flex items-center gap-2 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-black px-6 py-3 rounded-lg font-semibold transition-all transform hover:scale-105 shadow-xl">
            Explore Work <ChevronRight size={18} />
          </a>
          <a href={PERSONAL_INFO.github} target="_blank" rel="noreferrer" className="flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white border border-white/20 px-6 py-3 rounded-lg font-semibold transition-all backdrop-blur-sm">
            <GithubIcon size={18} /> GitHub
          </a>
          <a href={PERSONAL_INFO.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white border border-white/20 px-6 py-3 rounded-lg font-semibold transition-all backdrop-blur-sm">
            <LinkedinIcon size={18} /> LinkedIn
          </a>
        </div>
      </div>
    </div>
  </section>
);

const ExperienceAndEducation = () => (
  <section id="experience" className="py-20 border-t border-cyan-500/20 bg-gradient-to-b from-[#050505] to-[#0a0a0a]">
    <div className="max-w-7xl mx-auto px-8 grid md:grid-cols-2 gap-12">
      
      {/* Experience Column */}
      <div>
        <div className="flex items-center gap-3 mb-8">
          <div className="p-2.5 bg-gradient-to-br from-blue-500/20 to-cyan-500/10 text-blue-400 rounded-lg border border-blue-500/30">
            <Briefcase size={20} />
          </div>
          <h2 className="text-2xl font-bold text-white tracking-tight">EXPERIENCE</h2>
        </div>
        <div className="space-y-4">
          {EXPERIENCE.map((exp) => (
            <div key={exp.id} className="group bg-gradient-to-br from-blue-500/10 to-cyan-500/5 border border-blue-500/20 p-5 rounded-xl backdrop-blur-sm hover:border-blue-500/40 hover:from-blue-500/15 transition-all">
              <div className="text-xs font-mono text-cyan-400 mb-2 uppercase tracking-wider">• {exp.date}</div>
              <h3 className="text-lg font-bold text-white mb-1 group-hover:text-cyan-400 transition-colors">{exp.role}</h3>
              <div className="text-sm text-blue-300 font-medium flex items-center gap-1 mb-2">
                <Globe size={13} /> {exp.company}
              </div>
              <p className="text-sm text-slate-400 mb-3">{exp.description}</p>
              <div className="bg-blue-500/10 border border-blue-500/20 p-3 rounded-lg text-xs text-blue-200 mb-3">
                <strong className="text-cyan-400">Impact: </strong>{exp.impact}
              </div>
              {exp.githubUrl && (
                <a href={exp.githubUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 hover:from-cyan-500/40 hover:to-blue-500/40 text-cyan-300 hover:text-cyan-200 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all border border-cyan-500/30">
                  <GithubIcon size={12} /> View Code
                </a>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Education Column */}
      <div>
        <div className="flex items-center gap-3 mb-8">
          <div className="p-2.5 bg-gradient-to-br from-cyan-500/20 to-teal-500/10 text-cyan-400 rounded-lg border border-cyan-500/30">
            <GraduationCap size={20} />
          </div>
          <h2 className="text-2xl font-bold text-white tracking-tight">EDUCATION</h2>
        </div>
        <div className="space-y-4">
          {EDUCATION.map((edu) => (
            <div key={edu.id} className="group bg-gradient-to-br from-cyan-500/10 to-teal-500/5 border border-cyan-500/20 p-5 rounded-xl backdrop-blur-sm hover:border-cyan-500/40 hover:from-cyan-500/15 transition-all">
              <div className="text-xs font-mono text-cyan-400 mb-2 uppercase tracking-wider">• {edu.date}</div>
              <h3 className="text-lg font-bold text-white mb-1 group-hover:text-cyan-400 transition-colors">{edu.degree}</h3>
              <div className="text-sm text-cyan-300 font-medium mb-2">{edu.school}</div>
              <p className="text-xs text-slate-400 bg-white/5 inline-block px-2.5 py-1.5 rounded-lg border border-white/10">{edu.details}</p>
            </div>
          ))}
        </div>
      </div>

    </div>
  </section>
);

const Skills = () => {
  const skillColors = {
    0: "from-blue-500/20 to-blue-500/10 border-blue-500/30",
    1: "from-cyan-500/20 to-cyan-500/10 border-cyan-500/30",
    2: "from-purple-500/20 to-purple-500/10 border-purple-500/30",
    3: "from-teal-500/20 to-teal-500/10 border-teal-500/30"
  };

  const textColors = {
    0: "text-blue-400",
    1: "text-cyan-400",
    2: "text-purple-400",
    3: "text-teal-400"
  };

  return (
    <section id="skills" className="py-20 border-t border-cyan-500/20 bg-gradient-to-b from-[#0a0a0a] to-[#050505]">
      <div className="max-w-7xl mx-auto px-8">
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-white mb-3 tracking-tight">SKILLS</h2>
          <p className="text-slate-400 text-base max-w-2xl">Languages, frameworks, and tools powering my work across AI, IoT, and full-stack development.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {SKILLS.map((skillGroup, idx) => (
            <div key={idx} className={`group bg-gradient-to-br ${skillColors[idx]} border p-6 rounded-2xl backdrop-blur-sm hover:border-opacity-100 transition-all hover:shadow-lg`}>
              <h3 className={`text-sm font-bold uppercase tracking-wider mb-4 ${textColors[idx]} flex items-center gap-2`}>
                <Terminal size={16} /> {skillGroup.category}
              </h3>
              <ul className="flex flex-wrap gap-2.5">
                {skillGroup.items.map((item, i) => (
                  <li key={i} className="text-xs text-slate-300 bg-white/5 border border-white/10 hover:border-white/30 px-2.5 py-1.5 rounded-md transition-colors">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ProjectCard = ({ project }) => (
  <div className="group bg-gradient-to-br from-blue-500/10 to-cyan-500/5 p-6 rounded-2xl border border-blue-500/20 hover:border-blue-500/40 transition-all duration-300 flex flex-col h-full relative overflow-hidden">
    {/* Hover glow */}
    <div className="absolute inset-0 bg-gradient-to-br from-blue-500/0 via-transparent to-cyan-500/0 group-hover:from-blue-500/10 group-hover:to-cyan-500/10 transition-colors duration-500 pointer-events-none"></div>
    
    <div className="flex items-start justify-between mb-4 relative z-10">
      <div className="p-2.5 rounded-xl bg-blue-500/20 text-white border border-blue-500/30 group-hover:scale-110 transition-transform duration-300">
        <project.icon size={20} className="group-hover:text-cyan-400 transition-colors"/>
      </div>
      <span className="text-xs font-bold text-white bg-gradient-to-r from-cyan-500 to-blue-500 px-2.5 py-1 rounded-full shadow-lg">
        {project.badge}
      </span>
    </div>
    
    <div className="relative z-10 flex-grow">
      <div className="text-xs font-mono text-blue-300 mb-2 uppercase tracking-wider">{project.context}</div>
      <h3 className="text-lg font-bold text-white mb-2 tracking-tight leading-tight group-hover:text-cyan-400 transition-colors">
        {project.title}
      </h3>
      <p className="text-sm text-slate-400 mb-4 leading-relaxed">
        {project.description}
      </p>
    </div>
    
    <div className="flex flex-col gap-3 mt-auto relative z-10">
      <div className="flex flex-wrap gap-1.5">
        {project.tech.map((tech, idx) => (
          <span key={idx} className="bg-[#050505] text-slate-300 border border-white/10 text-xs font-medium px-2 py-1 rounded-md">
            {tech}
          </span>
        ))}
      </div>
      
      {project.githubUrl && (
        <a 
          href={project.githubUrl} 
          target="_blank" 
          rel="noreferrer" 
          className="flex items-center justify-center gap-1.5 w-full bg-gradient-to-r from-cyan-500/30 to-blue-500/30 hover:from-cyan-500/50 hover:to-blue-500/50 text-cyan-300 hover:text-cyan-200 py-2.5 rounded-lg text-xs font-bold transition-all border border-cyan-500/20"
        >
          <GithubIcon size={14} /> View Code
        </a>
      )}
    </div>
  </div>
);

const Projects = () => (
  <section id="work" className="py-20 border-t border-cyan-500/20 bg-gradient-to-b from-[#050505] to-[#0a0a0a]">
    <div className="max-w-7xl mx-auto px-8">
      <div className="mb-12">
        <h2 className="text-3xl font-bold text-white mb-3 tracking-tight">PROJECTS</h2>
        <p className="text-slate-400 text-base max-w-2xl">Hackathon-winning solutions, ML models, and edge computing systems built to solve real-world problems.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {PROJECTS_AND_AWARDS.map(project => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="bg-gradient-to-t from-[#050505] to-[#0a0a0a] text-white py-12 border-t border-cyan-500/20">
    <div className="max-w-7xl mx-auto px-8 flex flex-col md:flex-row justify-between items-center gap-6">
      <div className="flex flex-col md:flex-row items-center gap-4">
        <div className="font-bold text-2xl text-white tracking-tight font-mono drop-shadow-lg">
          <span className="text-cyan-400">&lt;/&nbsp;</span>Ongsa<span className="text-cyan-400">&gt;</span>
        </div>
        <div className="h-8 w-px bg-white/10 hidden md:block"></div>
        <div>
          <p className="text-slate-500 text-sm text-center md:text-left">Building AI & IoT solutions. Bangkok, Thailand. © 2024</p>
        </div>
      </div>
      
      <div className="flex gap-3">
        <a href={`mailto:${PERSONAL_INFO.email}`} className="p-3 bg-white/5 border border-white/20 hover:bg-cyan-500/20 hover:border-cyan-500/40 text-slate-300 hover:text-cyan-300 rounded-lg transition-all">
          <Mail size={18} />
        </a>
        <a href={PERSONAL_INFO.linkedin} target="_blank" rel="noreferrer" className="p-3 bg-white/5 border border-white/20 hover:bg-blue-500/20 hover:border-blue-500/40 text-slate-300 hover:text-blue-300 rounded-lg transition-all">
          <LinkedinIcon size={18} />
        </a>
        <a href={PERSONAL_INFO.github} target="_blank" rel="noreferrer" className="p-3 bg-white/5 border border-white/20 hover:bg-white/20 text-slate-300 hover:text-white rounded-lg transition-all">
          <GithubIcon size={18} />
        </a>
      </div>
    </div>
  </footer>
);

export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#050505] via-[#0a0a0a] to-[#050505] font-sans text-slate-300 selection:bg-cyan-500/40 selection:text-cyan-100 scroll-smooth">
      <NavBar />
      <main>
        <Hero />
        <ExperienceAndEducation />
        <Projects />
        <Skills />
      </main>
      <Footer />
    </div>
  );
}