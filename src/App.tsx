/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useInView } from 'motion/react';
import { 
  Mail, 
  FileText, 
  ExternalLink, 
  ChevronRight, 
  Layout, 
  Search, 
  Users, 
  Zap, 
  CheckCircle2, 
  ArrowRight,
  ArrowLeft,
  Loader2,
  Menu,
  X,
  Star,
  Layers,
  MousePointer2,
  Smartphone,
  Globe,
  Palette,
  Monitor,
  Grid
} from 'lucide-react';
import { cn } from './lib/utils';

// --- Types ---

interface Project {
  id: number;
  title: string;
  description: string;
  tools: string[];
  category: string;
}

// --- Data ---

const ROLES = ["UI Designer", "UX Researcher", "Product Designer", "Interaction Designer"];

const PROJECTS: Project[] = [
  {
    id: 1,
    title: "Prana Yoga and Wellness App",
    description: "A comprehensive yoga and wellness platform designed to help users find balance, strength, and mindfulness through guided practices and personalized plans.",
    tools: ["Figma", "Design Systems", "User Research", "Prototyping"],
    category: "Mobile Design"
  },
  {
    id: 2,
    title: "Lumina Dashboard",
    description: "Advanced analytics platform for renewable energy providers, focusing on data visualization and real-time monitoring.",
    tools: ["Adobe XD", "Prototyping", "Information Architecture"],
    category: "Web App"
  },
  {
    id: 3,
    title: "Nexus VR Interface",
    description: "Conceptual spatial UI design for next-generation virtual reality collaboration tools.",
    tools: ["Figma", "3D Modeling", "Interaction Design"],
    category: "Spatial UI"
  },
  {
    id: 4,
    title: "FinFlow Wallet",
    description: "A minimalist digital wallet focused on accessibility and intuitive financial management for senior citizens.",
    tools: ["Illustrator", "Usability Testing", "Wireframing"],
    category: "Fintech"
  }
];

const TOOL_SKILLS = [
  { name: 'Figma', level: '95%', slug: 'figma' },
  { name: 'Sketch', level: '80%', slug: 'sketch' },
  { 
    name: 'Power Apps', 
    level: '80%', 
    slug: 'microsoftpowerapps',
    iconUrl: 'https://img.icons8.com/color/512/microsoft-power-apps.png'
  },
  { name: 'Revit', level: '80%', slug: 'autodeskrevit' },
  { name: 'AutoCad', level: '80%', slug: 'autocad' },
];

const EDUCATION = [
  {
    period: "2018 - 2022",
    title: "B.Tech in civil engineering",
    institution: "Andhra Loyola Institute of Engineering & Technology"
  },
  {
    period: "2016 - 2018",
    title: "Intermediate MPC",
    institution: "Narayana Junior College"
  },
  {
    period: "2013 - 2016",
    title: "High School",
    institution: "Narayana Group of Schools"
  }
];

const EXPERIENCE = [
  {
    period: "April 2024 - March 2026",
    title: "UI/UX Designer",
    company: "AstraGen Pvt. Ltd."
  },
  {
    period: "Dec 2022 - Jan 2023",
    title: "Junior Revit Precast Modeller",
    company: "Possibuild Building Technologies"
  }
];

const COLORS = ['#10b981', '#3b82f6', '#8b5cf6', '#f59e0b'];

const PROCESS_STEPS = [
  { title: "Research", icon: <Search className="w-6 h-6" />, desc: "Understanding user needs and market trends." },
  { title: "Ideation", icon: <Zap className="w-6 h-6" />, desc: "Brainstorming and conceptualizing solutions." },
  { title: "Wireframing", icon: <Layout className="w-6 h-6" />, desc: "Building the skeleton of the interface." },
  { title: "Prototyping", icon: <MousePointer2 className="w-6 h-6" />, desc: "Creating interactive simulations." },
  { title: "Testing", icon: <Users className="w-6 h-6" />, desc: "Validating designs with real users." },
  { title: "Final Design", icon: <CheckCircle2 className="w-6 h-6" />, desc: "Polishing and preparing for handoff." },
];

const SERVICES = [
  {
    title: "UI/UX Design",
    description: "Design responsive, user-friendly interfaces using Figma to enhance usability and visual consistency.",
    icon: <Monitor className="w-8 h-8" />
  },
  {
    title: "User Research",
    description: "Identify user needs through interviews and surveys. Tools used: Maze, Google Forms, Miro.",
    icon: <Search className="w-8 h-8" />
  },
  {
    title: "Wireframing",
    description: "Create low to high-fidelity wireframes and prototypes in Figma to visualize and test ideas.",
    icon: <Grid className="w-8 h-8" />
  },
  {
    title: "Usability Testing",
    description: "Conduct user testing to gather feedback and improve design for better usability and satisfaction.",
    icon: <Layers className="w-8 h-8" />
  }
];

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Services', href: '#services' },
    { name: 'Resume', href: '#resume' },
    { name: 'Skills', href: '#skills' },
    { name: 'Portfolio', href: '#portfolio' },
    { name: 'Process', href: '#process' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={cn(
      "fixed top-0 left-0 w-full z-50 transition-all duration-500 py-4 px-6 md:px-12",
      isScrolled ? "glass py-3" : "bg-transparent"
    )}>
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-2xl font-bold font-display tracking-tighter"
        >
          SIDDHARTHA<span className="text-brand-primary">.</span>
        </motion.div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link, i) => (
            <motion.a
              key={link.name}
              href={link.href}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="text-sm font-medium text-white/70 hover:text-brand-primary transition-colors"
            >
              {link.name}
            </motion.a>
          ))}
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass mt-4 rounded-2xl overflow-hidden"
          >
            <div className="flex flex-col p-6 gap-4">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  onClick={() => setIsMenuOpen(false)}
                  className="text-lg font-medium"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const StarBackground = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="fixed inset-0 z-[-1] overflow-hidden pointer-events-none">
      <div className="absolute inset-0 bg-[#030303]" />
      
      {/* Ambient Glows */}
      <motion.div 
        animate={{ x: mousePos.x * 0.5, y: mousePos.y * 0.5 }}
        className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(16,185,129,0.08),transparent_70%)]" 
      />
      <motion.div 
        animate={{ x: mousePos.x * -0.5, y: mousePos.y * -0.5 }}
        className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(59,130,246,0.08),transparent_60%)]" 
      />
      <motion.div 
        animate={{ x: mousePos.x * 0.3, y: mousePos.y * -0.3 }}
        className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,rgba(139,92,246,0.08),transparent_60%)]" 
      />
      
      {/* Animated Stars */}
      <motion.div 
        animate={{ x: mousePos.x, y: mousePos.y }}
        className="absolute inset-0"
      >
        {[...Array(150)].map((_, i) => {
          const size = Math.random() * 2 + 1;
          const duration = Math.random() * 5 + 3;
          const delay = Math.random() * 10;
          
          return (
            <motion.div
              key={i}
              className="absolute bg-white rounded-full"
              style={{
                width: size,
                height: size,
                left: Math.random() * 100 + '%',
                top: Math.random() * 100 + '%',
                boxShadow: size > 2 ? '0 0 10px rgba(255, 255, 255, 0.5)' : 'none',
              }}
              animate={{ 
                opacity: [0.1, 0.7, 0.1],
                scale: [1, 1.2, 1],
                y: [0, -10, 0],
                x: [0, 5, 0]
              }}
              transition={{ 
                duration: duration, 
                repeat: Infinity,
                delay: delay,
                ease: "easeInOut"
              }}
            />
          );
        })}
      </motion.div>

      {/* Shooting Stars */}
      {[...Array(5)].map((_, i) => (
        <motion.div
          key={`shooting-${i}`}
          className="absolute h-[1px] bg-gradient-to-r from-transparent via-white to-transparent"
          style={{
            width: Math.random() * 100 + 100,
            left: Math.random() * 100 + '%',
            top: Math.random() * 100 + '%',
            rotate: '-45deg',
            opacity: 0
          }}
          animate={{
            x: [-200, 800],
            y: [200, -800],
            opacity: [0, 1, 0]
          }}
          transition={{
            duration: Math.random() * 2 + 1,
            repeat: Infinity,
            delay: Math.random() * 20 + 5,
            ease: "easeOut"
          }}
        />
      ))}
    </div>
  );
};

const Hero = () => {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROLES.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 pt-20 overflow-hidden">
      <div className="max-w-7xl mx-auto w-full flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center"
        >
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-primary/10 border border-brand-primary/20 text-brand-primary text-xs font-bold uppercase tracking-widest mb-6"
          >
            <Star className="w-3 h-3 fill-current" />
            Available for new projects
          </motion.div>
          
          <h1 className="text-6xl md:text-8xl font-light tracking-tighter leading-none mb-6">
            Hi, I am <br />
            Siddhartha
          </h1>
          
          <div className="h-12 mb-6">
            <AnimatePresence mode="wait">
              <motion.p
                key={ROLES[roleIndex]}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="text-2xl md:text-3xl font-display text-white/80"
              >
                {ROLES[roleIndex]}
              </motion.p>
            </AnimatePresence>
          </div>

          <p className="text-lg text-white/60 max-w-lg mb-10 leading-relaxed">
            I design user-centered interfaces that blend usability, aesthetics, and smooth interaction. Crafting intuitive digital experiences is my passion.
          </p>

          <div className="flex flex-wrap justify-center gap-4 mb-12">
            <a 
              href="#portfolio"
              className="px-8 py-4 rounded-full bg-brand-primary text-black font-bold hover:scale-105 transition-transform flex items-center gap-2"
            >
              View Portfolio <ArrowRight className="w-4 h-4" />
            </a>
            <a 
              href="#contact"
              className="px-8 py-4 rounded-full border border-white/20 text-white font-bold hover:bg-white/10 transition-all flex items-center gap-2"
            >
              Contact Me <Mail className="w-4 h-4" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const Services = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="services" className="py-24 px-6" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            className="text-brand-primary font-bold uppercase tracking-widest text-sm mb-4 block"
          >
            Services
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-bold leading-tight"
          >
            Crafting Solutions Tailored <br className="hidden md:block" /> to Your Needs
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {SERVICES.map((service, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 + i * 0.1 }}
              className="glass p-10 rounded-[2rem] flex flex-col md:flex-row gap-8 items-start group hover:bg-white/5 transition-colors"
            >
              <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center text-brand-primary group-hover:scale-110 transition-transform shrink-0">
                {service.icon}
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
                <p className="text-white/60 leading-relaxed text-lg">
                  {service.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Resume = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="resume" className="py-24 px-6" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-8">
          <div>
            <motion.span 
              initial={{ opacity: 0, y: 10 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              className="text-brand-primary font-bold uppercase tracking-widest text-sm mb-4 block"
            >
              Resume
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-6xl font-bold leading-tight max-w-3xl"
            >
              Academic knowledge and hands-on expertise
            </motion.h2>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Education */}
          <div>
            <motion.h3 
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              className="text-3xl font-bold mb-12"
            >
              Education
            </motion.h3>
            <div className="space-y-12 relative before:absolute before:left-[7px] before:top-2 before:bottom-2 before:w-[2px] before:bg-white/10">
              {EDUCATION.map((item, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.3 + i * 0.1 }}
                  className="relative pl-10"
                >
                  <div className="absolute left-0 top-2 w-4 h-4 rounded-full bg-brand-primary border-4 border-[#030303] z-10" />
                  <span className="text-sm text-white/40 font-medium mb-2 block">{item.period}</span>
                  <h4 className="text-xl font-bold mb-2">{item.title}</h4>
                  <p className="text-white/60">{item.institution}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Experience */}
          <div>
            <motion.h3 
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              className="text-3xl font-bold mb-12"
            >
              Experience
            </motion.h3>
            <div className="space-y-12 relative before:absolute before:left-[7px] before:top-2 before:bottom-2 before:w-[2px] before:bg-white/10">
              {EXPERIENCE.map((item, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.3 + i * 0.1 }}
                  className="relative pl-10"
                >
                  <div className="absolute left-0 top-2 w-4 h-4 rounded-full bg-brand-primary border-4 border-[#030303] z-10" />
                  <span className="text-sm text-white/40 font-medium mb-2 block">{item.period}</span>
                  <h4 className="text-xl font-bold mb-2">{item.title}</h4>
                  <p className="text-white/60">{item.company}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Skills = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" className="py-24 px-6 bg-white/[0.02]" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            className="text-4xl md:text-5xl font-bold mb-6"
          >
            Technical <span className="text-brand-primary">Arsenal</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="text-white/60 max-w-2xl mx-auto"
          >
            A comprehensive look at my design capabilities and technical proficiency across various domains.
          </motion.p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 md:gap-12">
          {TOOL_SKILLS.map((skill, i) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1 }}
              className="flex flex-col items-center group"
            >
              <div className="relative w-full aspect-[3/4] bg-[#111111] rounded-t-full flex flex-col items-center justify-center p-6 border border-white/5 group-hover:border-brand-primary/30 transition-all duration-500 overflow-hidden">
                {/* Background Glow */}
                <div className="absolute inset-0 bg-gradient-to-b from-brand-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="relative z-10 flex flex-col items-center gap-6">
                  <div className="w-12 h-12 flex items-center justify-center">
                    <img 
                      src={skill.iconUrl || `https://cdn.simpleicons.org/${skill.slug}`} 
                      alt={skill.name}
                      className="w-10 h-10 object-contain group-hover:scale-110 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <span className="text-3xl md:text-4xl font-bold tracking-tighter">
                    {skill.level}
                  </span>
                </div>
              </div>
              <span className="mt-6 text-sm font-medium text-white/40 group-hover:text-white transition-colors uppercase tracking-widest">
                {skill.name}
              </span>
            </motion.div>
          ))}
        </div>

        {/* Skill Tags */}
        <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { 
              title: "UIUX Designer", 
              skills: ["Wireframing", "Prototyping", "User Interface", "User Research", "User Flows", "Usability Testing", "Responsive Design"] 
            },
            { 
              title: "Microsoft Dynamics 365 CRM Consultant", 
              skills: ["Power Apps (Model & Canvas Apps)", "Power Automate", "Power Pages", "Dataverse", "Data Imports & Migration", "Plugins", "C#", "JavaScript", "Business Rules"] 
            },
            { 
              title: "BIM Modeller", 
              skills: ["Revit Architecture", "Revit Structure", "Revit Precast", "AutoCad", "Primavera P6"] 
            }
          ].map((group, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.6 + i * 0.1 }}
              className="glass p-6 rounded-2xl"
            >
              <h4 className="font-bold mb-4 text-brand-primary">{group.title}</h4>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span key={skill} className="px-3 py-1 rounded-full bg-white/5 text-xs text-white/70 border border-white/10">
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ProjectDetail = ({ project, onBack }: { project: Project; onBack: () => void }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen bg-[#030303] pb-24"
    >
      {/* Header */}
      <header className="fixed top-0 left-0 w-full z-50 glass py-4 px-6 md:px-12 flex justify-between items-center">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-white/70 hover:text-brand-primary transition-colors font-medium"
        >
          <ArrowLeft className="w-5 h-5" /> Back to Portfolio
        </button>
        <div className="text-xl font-bold font-display tracking-tighter">
          SIDDHARTHA<span className="text-brand-primary">.</span>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-12"
          >
            <span className="text-brand-primary font-bold uppercase tracking-widest text-sm mb-4 block">Case Study</span>
            <h1 className="text-5xl md:text-7xl font-bold mb-6">{project.title}</h1>
            <p className="text-xl text-white/60 max-w-3xl leading-relaxed">
              {project.description}
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
            <div className="glass p-8 rounded-3xl">
              <h4 className="text-brand-primary font-bold mb-2">Role</h4>
              <p className="text-white/70">Lead UI/UX Designer</p>
            </div>
            <div className="glass p-8 rounded-3xl">
              <h4 className="text-brand-primary font-bold mb-2">Duration</h4>
              <p className="text-white/70">8 Weeks</p>
            </div>
            <div className="glass p-8 rounded-3xl">
              <h4 className="text-brand-primary font-bold mb-2">Tools</h4>
              <p className="text-white/70">{project.tools.join(", ")}</p>
            </div>
          </div>

          {/* Main Mockup */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="relative aspect-[16/9] rounded-[3rem] overflow-hidden glass border border-white/10 shadow-2xl shadow-brand-primary/10"
          >
            <img 
              src="input_file_11.png" 
              alt="Prana Yoga & Wellness Main Mockup" 
              className="w-full h-full object-cover"
              loading="eager"
              referrerPolicy="no-referrer"
              onError={(e) => {
                (e.target as HTMLImageElement).src = "https://picsum.photos/seed/yoga/1920/1080";
              }}
            />
          </motion.div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 px-6 bg-white/[0.02]">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold mb-16 text-center">The <span className="text-brand-primary">Process</span></h2>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
            {[
              { step: "01", title: "Empathize", desc: "Understanding user needs through research and interviews." },
              { step: "02", title: "Define", desc: "Synthesizing findings to define the core problem and goals." },
              { step: "03", title: "Ideate", desc: "Brainstorming solutions and creating user flows." },
              { step: "04", title: "Design", desc: "Crafting wireframes and high-fidelity interfaces." },
              { step: "05", title: "Test", desc: "Validating designs with real users for iterative improvements." }
            ].map((item, i) => (
              <div key={i} className="relative group">
                <div className="text-6xl font-black text-white/5 absolute -top-8 -left-4 group-hover:text-brand-primary/10 transition-colors">{item.step}</div>
                <div className="relative z-10">
                  <h3 className="text-xl font-bold mb-4 text-brand-primary">{item.title}</h3>
                  <p className="text-white/50 text-sm leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Overview Section */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20">
          <div>
            <h3 className="text-3xl font-bold mb-8">Problem Statement</h3>
            <p className="text-white/60 leading-relaxed mb-12">
              Many individuals want to incorporate yoga into their daily lives but find it difficult to stay consistent. Existing apps often feel overwhelming with too much content or lack the personalization needed to keep users motivated and tracking their progress effectively.
            </p>
            
            <h3 className="text-3xl font-bold mb-8">Objective & Goals</h3>
            <ul className="space-y-4">
              {[
                "Create a seamless onboarding experience that tailors content to user skill levels.",
                "Design an intuitive interface for discovering and following yoga practices.",
                "Implement a progress tracking system that celebrates small wins.",
                "Foster a sense of mindfulness through clean, calming visual design."
              ].map((goal, i) => (
                <li key={i} className="flex gap-4 items-start">
                  <CheckCircle2 className="text-brand-primary w-6 h-6 shrink-0 mt-1" />
                  <span className="text-white/70">{goal}</span>
                </li>
              ))}
            </ul>
          </div>
          
          <div className="glass p-12 rounded-[3rem]">
            <h3 className="text-3xl font-bold mb-8">End Users</h3>
            <div className="grid grid-cols-2 gap-6">
              {[
                { name: "Busy Professionals", img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200&h=200" },
                { name: "Yoga Beginners", img: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=200&h=200" },
                { name: "Wellness Enthusiasts", img: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&q=80&w=200&h=200" },
                { name: "Remote Workers", img: "https://images.unsplash.com/photo-1586769852836-bc069f19e1b6?auto=format&fit=crop&q=80&w=200&h=200" }
              ].map((user, i) => (
                <div key={i} className="text-center">
                  <div className="w-24 h-24 rounded-full overflow-hidden mx-auto mb-4 border-2 border-brand-primary/20">
                    <img src={user.img} alt={user.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </div>
                  <p className="text-sm font-medium text-white/70">{user.name}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Research Section */}
      <section className="py-24 px-6 bg-white/[0.02]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center mb-32">
            <div>
              <h3 className="text-3xl font-bold mb-8">User Persona</h3>
              <div className="glass p-8 rounded-3xl border-l-4 border-brand-primary">
                <div className="flex items-center gap-6 mb-6">
                  <img src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=100&h=100" alt="Persona" className="w-16 h-16 rounded-full object-cover" referrerPolicy="no-referrer" />
                  <div>
                    <h4 className="text-xl font-bold">Maya, 29</h4>
                    <p className="text-brand-primary text-sm">Marketing Manager</p>
                  </div>
                </div>
                <p className="text-white/60 text-sm italic mb-6">"I need a way to de-stress after long work hours without spending hours searching for the right routine."</p>
                <div className="space-y-4">
                  <div>
                    <h5 className="text-xs font-bold uppercase tracking-widest text-white/40 mb-2">Frustrations</h5>
                    <p className="text-sm text-white/70">Inconsistent schedule, overwhelming app interfaces, lack of clear progress indicators.</p>
                  </div>
                  <div>
                    <h5 className="text-xs font-bold uppercase tracking-widest text-white/40 mb-2">Goals</h5>
                    <p className="text-sm text-white/70">Find 15-20 min routines, track mental clarity, learn proper asana forms.</p>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <h3 className="text-3xl font-bold mb-8">Empathy Map</h3>
              <div className="grid grid-cols-2 gap-4">
                {["Says", "Thinks", "Does", "Feels"].map((quadrant) => (
                  <div key={quadrant} className="glass p-6 rounded-2xl aspect-square flex flex-col items-center justify-center text-center">
                    <h4 className="text-brand-primary font-bold mb-2">{quadrant}</h4>
                    <p className="text-white/40 text-xs">User insights gathered during research phase.</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mb-32">
            <h3 className="text-3xl font-bold mb-12 text-center">User Flow</h3>
            <div className="glass p-12 rounded-[3rem] flex flex-col md:flex-row items-center justify-center gap-8">
              {["Onboarding", "Set Goals", "Explore Classes", "Start Practice", "Complete & Track"].map((step, i) => (
                <React.Fragment key={i}>
                  <div className="px-6 py-4 rounded-xl bg-brand-primary/10 border border-brand-primary/20 text-brand-primary font-bold text-sm">
                    {step}
                  </div>
                  {i < 4 && <ChevronRight className="w-6 h-6 text-white/20 hidden md:block" />}
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Design Section */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="mb-32">
            <h3 className="text-3xl font-bold mb-8">Wireframes</h3>
            <p className="text-white/60 mb-12 max-w-2xl">
              Low-fidelity wireframes focused on information architecture and core navigation patterns, ensuring a logical flow before moving to visual design.
            </p>
            
            <div className="space-y-8">
              {/* Row 1: Onboarding Flow */}
              <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                {[
                  { src: "input_file_0.png", label: "Landing" },
                  { src: "input_file_1.png", label: "Onboarding 1" },
                  { src: "input_file_2.png", label: "Onboarding 2" },
                  { src: "input_file_3.png", label: "Onboarding 3" },
                  { src: "input_file_4.png", label: "Onboarding 4" }
                ].map((item, i) => (
                  <div key={i} className="space-y-3">
                    <div className="rounded-2xl overflow-hidden glass border border-white/10 aspect-[9/19]">
                      <img 
                        src={item.src} 
                        alt={item.label} 
                        className="w-full h-full object-cover" 
                        referrerPolicy="no-referrer"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = `https://picsum.photos/seed/${item.label}-wire/400/800`;
                        }}
                      />
                    </div>
                    <p className="text-[10px] text-center text-white/40 uppercase tracking-widest font-bold">{item.label}</p>
                  </div>
                ))}
              </div>

              {/* Row 2: Core App Screens */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto">
                {[
                  { src: "input_file_5.png", label: "Home" },
                  { src: "input_file_6.png", label: "Explore" },
                  { src: "input_file_7.png", label: "Practice" },
                  { src: "input_file_8.png", label: "Profile" }
                ].map((item, i) => (
                  <div key={i} className="space-y-3">
                    <div className="rounded-2xl overflow-hidden glass border border-white/10 aspect-[9/19]">
                      <img 
                        src={item.src} 
                        alt={item.label} 
                        className="w-full h-full object-cover" 
                        referrerPolicy="no-referrer"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = `https://picsum.photos/seed/${item.label}-wire/400/800`;
                        }}
                      />
                    </div>
                    <p className="text-[10px] text-center text-white/40 uppercase tracking-widest font-bold">{item.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mb-32">
            <h3 className="text-3xl font-bold mb-8">High-Fidelity Screens</h3>
            <p className="text-white/60 mb-12 max-w-2xl">
              The final visual design utilizes a warm, organic palette and soft typography to create a calming atmosphere that aligns with the wellness theme.
            </p>
            
            <div className="space-y-8">
              {/* Row 1: Onboarding Flow */}
              <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                {[
                  { src: "input_file_0.png", label: "Landing" },
                  { src: "input_file_1.png", label: "Onboarding 1" },
                  { src: "input_file_2.png", label: "Onboarding 2" },
                  { src: "input_file_3.png", label: "Onboarding 3" },
                  { src: "input_file_4.png", label: "Onboarding 4" }
                ].map((item, i) => (
                  <div key={i} className="space-y-3">
                    <div className="rounded-2xl overflow-hidden glass border border-white/10 aspect-[9/19]">
                      <img 
                        src={item.src} 
                        alt={item.label} 
                        className="w-full h-full object-cover" 
                        referrerPolicy="no-referrer"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = `https://picsum.photos/seed/${item.label}-hifi/400/800`;
                        }}
                      />
                    </div>
                    <p className="text-[10px] text-center text-white/40 uppercase tracking-widest font-bold">{item.label}</p>
                  </div>
                ))}
              </div>

              {/* Row 2: Core App Screens */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto">
                {[
                  { src: "input_file_5.png", label: "Home" },
                  { src: "input_file_6.png", label: "Explore" },
                  { src: "input_file_7.png", label: "Practice" },
                  { src: "input_file_8.png", label: "Profile" }
                ].map((item, i) => (
                  <div key={i} className="space-y-3">
                    <div className="rounded-2xl overflow-hidden glass border border-white/10 aspect-[9/19]">
                      <img 
                        src={item.src} 
                        alt={item.label} 
                        className="w-full h-full object-cover" 
                        referrerPolicy="no-referrer"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = `https://picsum.photos/seed/${item.label}-hifi/400/800`;
                        }}
                      />
                    </div>
                    <p className="text-[10px] text-center text-white/40 uppercase tracking-widest font-bold">{item.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-3xl font-bold mb-12 text-center">App Mockups</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3].map((i) => (
                <div key={i} className="aspect-[9/16] rounded-[2.5rem] overflow-hidden glass border border-white/10 relative group">
                  <img 
                    src={`https://picsum.photos/seed/yoga${i}/1080/1920`} 
                    alt={`Mockup ${i}`} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#030303] to-transparent opacity-60" />
                  <div className="absolute bottom-8 left-8">
                    <p className="text-brand-primary font-bold text-sm uppercase tracking-widest mb-1">Feature 0{i}</p>
                    <h4 className="text-xl font-bold">Immersive Experience</h4>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testing & Results */}
      <section className="py-24 px-6 bg-brand-primary/5">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-8">Testing & <span className="text-brand-primary">Results</span></h2>
          <p className="text-white/60 mb-12 leading-relaxed">
            We conducted usability testing with 10 participants over two rounds. The feedback led to critical refinements in the class discovery filter and the progress visualization dashboard.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="glass p-8 rounded-3xl">
              <div className="text-4xl font-bold text-brand-primary mb-2">92%</div>
              <p className="text-sm text-white/40 uppercase tracking-widest">Task Success Rate</p>
            </div>
            <div className="glass p-8 rounded-3xl">
              <div className="text-4xl font-bold text-brand-primary mb-2">4.8/5</div>
              <p className="text-sm text-white/40 uppercase tracking-widest">User Satisfaction</p>
            </div>
            <div className="glass p-8 rounded-3xl">
              <div className="text-4xl font-bold text-brand-primary mb-2">-35%</div>
              <p className="text-sm text-white/40 uppercase tracking-widest">Onboarding Time</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="py-24 px-6 text-center">
        <h3 className="text-2xl font-bold mb-8">Want to see more?</h3>
        <button 
          onClick={onBack}
          className="px-8 py-4 rounded-full bg-brand-primary text-black font-bold hover:bg-brand-primary/90 transition-colors"
        >
          Back to Portfolio
        </button>
      </section>
    </motion.div>
  );
};

const Portfolio = ({ onProjectClick }: { onProjectClick: (p: Project) => void }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="portfolio" className="py-24 px-6" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <motion.h2 
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              className="text-4xl md:text-5xl font-bold mb-4"
            >
              Selected <span className="text-brand-primary">Works</span>
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.1 }}
              className="text-white/60"
            >
              A showcase of digital products crafted with precision and care.
            </motion.p>
          </div>
          <motion.button 
            initial={{ opacity: 0, x: 20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            className="text-brand-primary font-bold flex items-center gap-2 hover:gap-4 transition-all"
          >
            View All Projects <ChevronRight className="w-5 h-5" />
          </motion.button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {PROJECTS.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -10 }}
              className="group relative glass rounded-3xl overflow-hidden cursor-pointer"
              onClick={() => onProjectClick(project)}
            >
              <div className="aspect-video bg-gradient-to-br from-white/5 to-white/10 flex items-center justify-center p-12 relative overflow-hidden">
                <div className="absolute inset-0 bg-brand-primary/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                <motion.div 
                  whileHover={{ scale: 1.05 }}
                  className="w-full h-full glass rounded-2xl flex items-center justify-center overflow-hidden"
                >
                  {project.id === 1 ? (
                    <img 
                      src="input_file_11.png" 
                      alt={project.title} 
                      className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity duration-500" 
                      loading="eager" 
                      referrerPolicy="no-referrer"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = "https://picsum.photos/seed/yoga-app/800/600";
                      }}
                    />
                  ) : (
                    <Layout className="w-16 h-16 text-white/20 group-hover:text-brand-primary transition-colors" />
                  )}
                </motion.div>
                
                <div className="absolute top-6 right-6">
                  <span className="px-3 py-1 rounded-full glass text-[10px] font-bold uppercase tracking-widest">
                    {project.category}
                  </span>
                </div>
              </div>
              
              <div className="p-8">
                <h3 className="text-2xl font-bold mb-3 group-hover:text-brand-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-white/60 mb-6 line-clamp-2">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-8">
                  {project.tools.map((tool) => (
                    <span key={tool} className="text-xs text-white/40">#{tool}</span>
                  ))}
                </div>
                
                <button className="w-full py-4 rounded-xl border border-white/10 font-bold flex items-center justify-center gap-2 hover:bg-brand-primary hover:text-black hover:border-brand-primary transition-all">
                  View Case Study <ExternalLink className="w-4 h-4" />
                </button>
              </div>
              
              {/* Glow effect on hover */}
              <div className="absolute inset-0 border-2 border-brand-primary/0 group-hover:border-brand-primary/30 rounded-3xl pointer-events-none transition-all duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Process = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="process" className="py-24 px-6 bg-white/[0.02]" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            className="text-4xl md:text-5xl font-bold mb-6"
          >
            Design <span className="text-brand-primary">Process</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="text-white/60 max-w-2xl mx-auto"
          >
            A systematic approach to solving complex problems and creating delightful user experiences.
          </motion.p>
        </div>

        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute top-1/2 left-0 w-full h-0.5 bg-white/10 hidden lg:block -translate-y-1/2" />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8 relative z-10">
            {PROCESS_STEPS.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -10 }}
                className="flex flex-col items-center text-center group"
              >
                <div className="w-16 h-16 rounded-2xl glass flex items-center justify-center mb-6 group-hover:bg-brand-primary group-hover:text-black transition-all duration-500 relative">
                  {step.icon}
                  <div className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-brand-primary text-black text-[10px] font-bold flex items-center justify-center">
                    0{i + 1}
                  </div>
                </div>
                <h3 className="font-bold mb-2 text-lg">{step.title}</h3>
                <p className="text-xs text-white/50 leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <section id="contact" className="py-24 px-6" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            className="flex flex-col items-center"
          >
            <h2 className="text-4xl md:text-6xl font-bold mb-8 leading-tight">
              Let's create something <span className="text-gradient">amazing</span> together
            </h2>
            <p className="text-lg text-white/60 mb-12 max-w-md">
              Whether you have a specific project in mind or just want to chat about design, I'm always open to new opportunities.
            </p>
            
            <div className="space-y-6 w-full max-w-md">
              {[
                { icon: <Smartphone className="text-brand-primary" />, label: "Phone", value: "+91 9493593235", href: "tel:9493593235" },
                { icon: <Mail className="text-brand-secondary" />, label: "Email", value: "sidhubalagam.06@gmail.com", href: "mailto:sidhubalagam.06@gmail.com" }
              ].map((item, i) => (
                <motion.a
                  key={i}
                  href={item.href}
                  initial={{ opacity: 0, y: 10 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.3 + i * 0.1 }}
                  className="flex items-center gap-4 glass p-4 rounded-2xl hover:bg-white/10 transition-colors group text-left"
                >
                  <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center group-hover:scale-110 transition-transform">
                    {item.icon}
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-widest opacity-50">{item.label}</p>
                    <p className="font-bold">{item.value}</p>
                  </div>
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="py-12 px-6 border-t border-white/5">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="text-center md:text-left">
          <h3 className="text-2xl font-bold font-display tracking-tighter mb-2">
            SIDDHARTHA<span className="text-brand-primary">.</span>
          </h3>
          <p className="text-sm text-white/40">© {new Date().getFullYear()} Siddhartha. All rights reserved.</p>
        </div>
        
        <div className="flex gap-6">
          {[
            { Icon: Smartphone, href: "tel:9493593235" },
            { Icon: Mail, href: "mailto:sidhubalagam.06@gmail.com" }
          ].map((item, i) => (
            <a key={i} href={item.href} className="text-white/40 hover:text-brand-primary transition-colors">
              <item.Icon className="w-5 h-5" />
            </a>
          ))}
        </div>
        
        <div className="text-sm text-white/40">
          Designed with <span className="text-brand-primary">❤</span> by Siddhartha
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleProjectClick = (project: Project) => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setSelectedProject(project);
      window.scrollTo(0, 0);
    }, 7000);
  };

  return (
    <div className="relative selection:bg-brand-primary selection:text-black">
      <StarBackground />
      
      <AnimatePresence mode="wait">
        {isLoading ? (
          <motion.div
            key="loader"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-[#030303] flex flex-col items-center justify-center gap-8"
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              className="w-24 h-24 border-4 border-brand-primary/20 border-t-brand-primary rounded-full"
            />
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="text-center"
            >
              <h2 className="text-2xl font-bold mb-2">Entering Case Study</h2>
              <p className="text-white/40">Preparing the immersive experience...</p>
            </motion.div>
          </motion.div>
        ) : selectedProject ? (
          <ProjectDetail 
            project={selectedProject} 
            onBack={() => setSelectedProject(null)} 
          />
        ) : (
          <motion.div
            key="main"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <Navbar />
            <main>
              <Hero />
              <Services />
              <Resume />
              <Skills />
              <Portfolio onProjectClick={handleProjectClick} />
              <Process />
              <Contact />
            </main>
            <Footer />
          </motion.div>
        )}
      </AnimatePresence>
      
      {/* Custom Cursor Effect (Subtle) */}
      <div className="fixed inset-0 pointer-events-none z-[100] hidden lg:block">
        <motion.div
          className="w-8 h-8 rounded-full border border-brand-primary/30 absolute"
          animate={{
            x: -16,
            y: -16,
          }}
          style={{
            left: 0,
            top: 0,
          }}
        />
      </div>
    </div>
  );
}
