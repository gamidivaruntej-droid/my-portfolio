"use client";

import React, { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import {
  Mail,
  Briefcase,
  Cpu,
  Layers,
  Send,
  ExternalLink,
  Award,
  Terminal,
  MousePointerClick,
  MapPin,
  Phone,
  Code,
  ArrowRight,
  ChevronDown,
  Menu,
  X,
} from "lucide-react";

/* ─────────────── Animation Helpers ─────────────── */
const fadeUp = {
  hidden: { opacity: 0, y: 48 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } },
};
const fadeLeft = {
  hidden: { opacity: 0, x: -48 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } },
};
const fadeRight = {
  hidden: { opacity: 0, x: 48 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } },
};
const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

function FadeSection({
  children,
  className = "",
  variant = fadeUp,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  variant?: typeof fadeUp;
  delay?: number;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div
      ref={ref}
      variants={variant}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      transition={{ delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function StaggerSection({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div
      ref={ref}
      variants={staggerContainer}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ─────────────── SVG Tool Logos ─────────────── */
const tools = [
  {
    name: "AutoCAD",
    logo: (
      <svg className="w-9 h-9 fill-[#EF3F39]" viewBox="0 0 24 24">
        <path d="M12 2L2 22h4l2.5-5.5h7l2.5 5.5h4L12 2zm1 11H11l1-3 1 3z" />
      </svg>
    ),
  },
  {
    name: "DaVinci Resolve",
    logo: (
      <svg className="w-9 h-9" viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="10" fill="#1a1a1a" />
        <circle cx="12" cy="9.2" r="2.4" fill="#00C4CC" />
        <circle cx="9.4" cy="13.8" r="2.4" fill="#FFD700" />
        <circle cx="14.6" cy="13.8" r="2.4" fill="#FF4500" />
      </svg>
    ),
  },
  {
    name: "MATLAB",
    logo: (
      <svg className="w-9 h-9 fill-[#D45B12]" viewBox="0 0 24 24">
        <path d="M3 19c2-4 5-1 7-4s3-7 6.5-6.5S21 15 21 15s-4-1.5-6 1-3 7-6.5 5.5S3 19 3 19z" />
      </svg>
    ),
  },
  {
    name: "Arduino IDE",
    logo: (
      <svg className="w-9 h-9 fill-[#00979D]" viewBox="0 0 24 24">
        <path d="M7.5 7A4.5 4.5 0 0 0 3 11.5 4.5 4.5 0 0 0 7.5 16c2 0 3.5-1.2 4.1-2.8.6 1.6 2.1 2.8 4.1 2.8a4.5 4.5 0 0 0 4.5-4.5A4.5 4.5 0 0 0 16.5 7c-2 0-3.5 1.2-4.1 2.8C11.8 8.2 10.3 7 7.5 7zm0 1.5c1.8 0 3 1.2 3 3s-1.2 3-3 3-3-1.2-3-3 1.2-3 3-3zm9 0c1.8 0 3 1.2 3 3s-1.2 3-3 3-3-1.2-3-3 1.2-3 3-3zm-10.5 2.5v1h3v-1h-3zm10 0v.5h.5v1h-.5v.5h-1v-.5h-.5v-1h.5v-.5h1z" />
      </svg>
    ),
  },
  {
    name: "VS Code",
    logo: (
      <svg className="w-9 h-9 fill-[#007ACC]" viewBox="0 0 24 24">
        <path d="M23.984 6.742a.58.58 0 00-.236-.339L17.794.611a.573.573 0 00-.776.108L10.37 9.358l-5.69-4.225a.584.584 0 00-.705.008L.247 8.163a.576.576 0 00-.012.915l4.368 3.518-4.368 3.518a.576.576 0 00.012.915l3.728 3.022a.58.58 0 00.705.008l5.69-4.225 6.648 8.639a.573.573 0 00.776.108l5.954-5.792a.58.58 0 00.236-.339V7.227l-.016-.485zM17.65 17.58l-4.526-3.415 4.526-3.415v6.83z" />
      </svg>
    ),
  },
  {
    name: "Canva",
    logo: (
      <svg className="w-9 h-9 fill-[#00C4CC]" viewBox="0 0 24 24">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1.8 14.8c-1.3 0-2.4-.4-3.2-1.2-.8-.8-1.2-1.9-1.2-3.3s.4-2.5 1.2-3.3c.8-.8 1.9-1.2 3.2-1.2.9 0 1.8.2 2.5.7.7.4 1.2 1 1.5 1.8l-1.5.6c-.2-.5-.5-.8-.9-1.1-.4-.2-.9-.4-1.5-.4-.8 0-1.5.3-2 .8-.5.5-.8 1.3-.8 2.3s.3 1.8.8 2.3c.5.5 1.2.8 2 .8.6 0 1.1-.1 1.5-.4.4-.2.7-.6.9-1.1l1.5.6c-.3.8-.8 1.4-1.5 1.8-.7.5-1.6.7-2.6.7z" />
      </svg>
    ),
  },
];

const projects = [
  {
    title: "RestroHub",
    description:
      "A smart restaurant workforce management platform to automate task allocation, employee coordination, role-based dashboards, and Firestore real-time data sync.",
    tags: ["React.js", "Firebase", "Tailwind CSS"],
    category: "web",
    link: "https://restrohub-4be5c.web.app/",
  },
  {
    title: "Moringa Leaf Dryer",
    description:
      "Automated embedded system for drying Moringa leaves with temperature control via Arduino Uno, LM35 sensor, relay, Peltier system, and cooling fan.",
    tags: ["Arduino", "Embedded Systems", "LM35"],
    category: "embedded",
    link: null,
  },
  {
    title: "Manhole Sentinels",
    description:
      "IoT-based Smart Manhole Monitoring System using Arduino UNO, IR, LDR sensors, and LED safety warning automation for pedestrian safety.",
    tags: ["Arduino UNO", "IoT", "Embedded Systems"],
    category: "embedded",
    link: null,
  },
];

const certifications = [
  {
    title: "Front End Developer Internship",
    issuer: "Zetheta Algorithms Private Limited",
    desc: "Hands-on experience developing responsive UIs, modular React.js components, and semantic Tailwind CSS styles under Agile environments.",
  },
  {
    title: "Gaganyaan-1 Drone Arena Participation",
    issuer: "CVR College of Engineering",
    desc: "Designed and tested autonomous micro-drone navigation logic, sensor calibration parameters, and remote telemetry communication protocols.",
  },
  {
    title: "PCB Design & Fabrication Workshop",
    issuer: "Technotran",
    desc: "Practical training on schematic capture, board routing, component footprints, and chemical etching fabrication processes.",
  },
  {
    title: "Autonomous Robots Workshop",
    issuer: "CMR College of Engineering & Technology",
    desc: "Programmed obstacle avoidance logic, motor speed control loops, and ultrasonic sensor pipelines using Arduino Uno hardware.",
  },
];

/* ─────────────── Main Component ─────────────── */
export default function PortfolioPage() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [isSending, setIsSending] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [sendError, setSendError] = useState("");
  const [activeTab, setActiveTab] = useState("all");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setSendError("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsSending(true);
    setSendError("");

    try {
      const res = await fetch("https://formsubmit.co/ajax/gamidivaruntej@gmail.com", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
          _subject: `Portfolio Contact from ${formData.name}`,
          _template: "table",
          _captcha: "false",
        }),
      });
      const data = await res.json();
      if (data.success === "true" || data.success === true) {
        setIsSubmitted(true);
        setFormData({ name: "", email: "", message: "" });
        setTimeout(() => setIsSubmitted(false), 6000);
      } else {
        setSendError("Something went wrong. Please try again.");
      }
    } catch {
      setSendError("Network error — please try again or email gamidivaruntej@gmail.com directly.");
    } finally {
      setIsSending(false);
    }
  };

  const filteredProjects =
    activeTab === "all" ? projects : projects.filter((p) => p.category === activeTab);

  /* ─── Floating particles ─── */
  const particles = Array.from({ length: 14 });

  const navLinks = [
    { label: "Home", href: "#hero" },
    { label: "Services", href: "#services" },
    { label: "About me", href: "#about" },
    { label: "Skills & Tools", href: "#skills" },
    { label: "Portfolio", href: "#portfolio" },
    { label: "Contact me", href: "#contact" },
  ];

  return (
    <div className="min-h-screen bg-[#070707] text-white font-sans relative overflow-x-hidden">
      {/* Ambient glows */}
      <div className="pointer-events-none fixed top-[-15%] left-[-10%] w-[80vw] md:w-[55vw] h-[80vw] md:h-[55vw] rounded-full bg-[#ff5500] opacity-[0.03] blur-[140px] md:blur-[180px]" />
      <div className="pointer-events-none fixed bottom-[10%] right-[-10%] w-[70vw] md:w-[45vw] h-[70vw] md:h-[45vw] rounded-full bg-[#ff5500] opacity-[0.025] blur-[120px] md:blur-[160px]" />

      {/* Floating particles */}
      {particles.map((_, i) => (
        <motion.span
          key={i}
          className="pointer-events-none fixed w-1 h-1 rounded-full bg-[#ff5500]/30"
          style={{ left: `${Math.random() * 100}%`, top: `${Math.random() * 100}%` }}
          animate={{ y: [0, -30, 0], opacity: [0.15, 0.5, 0.15] }}
          transition={{ duration: 4 + Math.random() * 5, repeat: Infinity, delay: Math.random() * 4 }}
        />
      ))}

      {/* ── HEADER ── */}
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-0 left-0 w-full z-50 bg-[#070707]/85 backdrop-blur-xl border-b border-white/[0.04]"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-12 h-16 md:h-20 flex items-center justify-between md:grid md:grid-cols-3">
          
          {/* Mobile Logo */}
          <div className="flex items-center">
            <a href="#hero" className="text-sm font-extrabold tracking-wider text-white md:hidden">
              VARUN <span className="text-[#ff5500]">TEJ</span>
            </a>
          </div>

          {/* Desktop Centered Navigation Links */}
          <nav className="hidden md:flex items-center justify-center gap-7 whitespace-nowrap">
            {navLinks.map((link, idx) => (
              <a
                key={idx}
                href={link.href}
                className="relative py-2 text-sm font-semibold tracking-wider text-zinc-400 hover:text-[#ff5500] transition-colors duration-300 group"
              >
                {link.label}
                <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-[#ff5500] transition-all duration-300 group-hover:w-full rounded-full" />
              </a>
            ))}
          </nav>

          {/* Desktop Right CTA */}
          <div className="hidden md:flex justify-end">
            <a
              href="#contact"
              className="px-5 py-2 rounded-full border border-white/10 hover:border-[#ff5500]/60 hover:text-[#ff5500] transition-all duration-300 text-xs font-semibold tracking-wider uppercase hover:shadow-[0_0_18px_rgba(255,85,0,0.15)]"
            >
              Let's Talk
            </a>
          </div>

          {/* Mobile Hamburger Toggle Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-xl text-zinc-300 hover:text-white bg-zinc-900/80 border border-zinc-800"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5 text-[#ff5500]" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Navigation Dropdown Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="md:hidden border-b border-zinc-800/80 bg-[#090909]/95 backdrop-blur-2xl px-6 py-6 space-y-4"
            >
              <div className="flex flex-col space-y-3">
                {navLinks.map((link, idx) => (
                  <a
                    key={idx}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-base font-medium text-zinc-300 hover:text-[#ff5500] py-2 border-b border-zinc-900/60 transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full mt-4 py-3 rounded-xl bg-[#ff5500] text-white font-bold text-xs uppercase tracking-wider text-center block"
              >
                Let's Talk
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>

      {/* ── HERO ── */}
      <section id="hero" className="min-h-screen flex items-center pt-24 md:pt-20 max-w-7xl mx-auto px-5 sm:px-8 md:px-12">
        <div className="flex flex-col-reverse lg:flex-row items-center justify-between gap-10 md:gap-12 w-full py-12 md:py-20">
          {/* Left Content */}
          <div className="flex-1 max-w-2xl space-y-5 sm:space-y-8 text-center lg:text-left">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="text-xs sm:text-sm font-semibold tracking-[0.2em] text-[#ff5500] uppercase block"
            >
              Hi, I am
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="text-3xl sm:text-5xl md:text-7xl font-black tracking-tight leading-tight md:leading-none"
            >
              GAMIDI
              <br className="hidden sm:inline" />{" "}
              <span className="text-[#ff5500]">VARUN TEJ</span>
            </motion.h1>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.5 }}
              className="text-lg sm:text-xl md:text-2xl font-bold text-zinc-400 leading-snug"
            >
              Web Developer ·{" "}
              <span className="text-[#ff5500]">Motion Graphics Enthusiast</span>
              <br className="hidden sm:inline" /> · Embedded Systems Innovator
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.5 }}
              className="text-zinc-500 leading-relaxed text-sm sm:text-base md:text-lg max-w-lg mx-auto lg:mx-0"
            >
              ECE undergraduate building full-stack MERN platforms, custom embedded hardware,
              and creative motion graphics content from Hyderabad, India.
            </motion.p>

            {/* Social icons */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.5 }}
              className="flex items-center justify-center lg:justify-start gap-4 pt-2"
            >
              {[
                {
                  label: "GitHub",
                  href: "https://github.com/gamidivaruntej-droid",
                  icon: (
                    <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                    </svg>
                  ),
                },
                {
                  label: "LinkedIn",
                  href: "https://www.linkedin.com/in/gamidivaruntej/",
                  icon: (
                    <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                    </svg>
                  ),
                },
                {
                  label: "Email",
                  href: "mailto:gamidivaruntej@gmail.com",
                  icon: <Mail className="w-5 h-5" />,
                },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.href.startsWith("http") ? "_blank" : undefined}
                  rel={s.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  aria-label={s.label}
                  className="p-3 rounded-full bg-zinc-900 border border-zinc-800 hover:border-[#ff5500]/50 hover:bg-[#ff5500]/10 hover:text-[#ff5500] transition-all duration-300"
                >
                  {s.icon}
                </a>
              ))}
            </motion.div>
          </div>

          {/* Right portrait — fully blended, no frame */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
            className="flex-1 flex justify-center items-end relative max-w-sm lg:max-w-[420px] w-full"
          >
            {/* Raw image — photo's own dark bg does the heavy lifting */}
            <img
              src="/profile.jpg"
              alt="GAMIDI VARUN TEJ"
              className="w-full object-cover object-top select-none"
              style={{ maxHeight: "540px" }}
              draggable={false}
            />

            {/* All-edge gradient fades — blends photo into page */}
            <div className="absolute inset-0 pointer-events-none"
              style={{
                background: `
                  linear-gradient(to bottom, #070707 0%, transparent 18%),
                  linear-gradient(to top,    #070707 0%, transparent 22%),
                  linear-gradient(to right,  #070707 0%, transparent 20%),
                  linear-gradient(to left,   #070707 0%, transparent 20%)
                `
              }}
            />

            {/* Availability badge (No orange dot) */}
            <div className="absolute bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 bg-zinc-900/80 backdrop-blur-md border border-zinc-800/80 px-4 sm:px-5 py-2.5 sm:py-3 rounded-2xl flex items-center justify-center shadow-xl whitespace-nowrap z-10">
              <span className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-zinc-300">Available for Freelance</span>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.a
          href="#services"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-zinc-600 hover:text-[#ff5500] transition-colors"
        >
          <span className="text-[10px] font-bold uppercase tracking-widest">Scroll</span>
          <motion.div animate={{ y: [0, 7, 0] }} transition={{ duration: 1.6, repeat: Infinity }}>
            <ChevronDown className="w-5 h-5" />
          </motion.div>
        </motion.a>
      </section>

      {/* ── SERVICES ── */}
      <section id="services" className="py-28 max-w-7xl mx-auto px-6 md:px-12 border-t border-zinc-900/50">
        <FadeSection className="text-center max-w-xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#ff5500]">What I Offer</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold">My Specializations</h2>
          <div className="w-12 h-1 bg-[#ff5500] mx-auto rounded-full" />
        </FadeSection>

        <StaggerSection className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            {
              icon: <Code className="w-7 h-7 text-[#ff5500]" />,
              title: "Web Development",
              desc: "Full-stack MERN, Next.js, Firebase platforms with modern Tailwind CSS design.",
            },
            {
              icon: <Cpu className="w-7 h-7 text-[#ff5500]" />,
              title: "Embedded Systems",
              desc: "Custom hardware, sensor arrays, automated controls and micro-controller automation via Arduino.",
            },
            {
              icon: <Layers className="w-7 h-7 text-[#ff5500]" />,
              title: "Motion Graphics",
              desc: "Professional video stories, creative edits, and custom animations with DaVinci Resolve.",
            },
            {
              icon: <Briefcase className="w-7 h-7 text-[#ff5500]" />,
              title: "AI Integration",
              desc: "Computer vision pipelines, prompt engineering, data analytics with Tableau & Power BI.",
            },
          ].map((srv, idx) => (
            <motion.div
              key={idx}
              variants={fadeUp}
              whileHover={{ y: -6, boxShadow: "0 20px 40px rgba(255,85,0,0.07)" }}
              className="p-8 rounded-2xl bg-zinc-950/60 border border-zinc-900 hover:border-[#ff5500]/40 transition-all duration-300 group cursor-default"
            >
              <div className="w-14 h-14 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center mb-6 group-hover:bg-[#ff5500]/10 transition-colors">
                {srv.icon}
              </div>
              <h3 className="text-lg font-bold mb-3 group-hover:text-[#ff5500] transition-colors">{srv.title}</h3>
              <p className="text-zinc-500 text-sm leading-relaxed">{srv.desc}</p>
            </motion.div>
          ))}
        </StaggerSection>
      </section>

      {/* ── ABOUT ── */}
      <section id="about" className="py-28 border-t border-zinc-900/50">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <FadeSection className="text-center mb-16 space-y-4">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#ff5500]">Get to know me</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold">Professional Summary</h2>
            <div className="w-12 h-1 bg-[#ff5500] mx-auto rounded-full" />
          </FadeSection>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <FadeSection variant={fadeLeft}>
              <p className="text-zinc-400 leading-relaxed text-lg mb-8">
                Electronics and Communication Engineering student at CMR College of Engineering & Technology
                with strong interests in Web Development, Embedded Systems, Motion Graphics, and Artificial Intelligence.
                Hands-on experience in MERN, Firebase, Arduino-based automation, and modern web architectures.
              </p>
              <div className="space-y-3">
                {[
                  { label: "College Education", value: "B.Tech ECE — CGPA 7.99 / 10" },
                  { label: "Intermediate MPC", value: "PGR Junior College — 937 / 1000" },
                  { label: "Radcliffe School CBSE", value: "Percentage: 81%" },
                  { label: "Location", value: "Hyderabad, Telangana, India" },
                  { label: "Email", value: "gamidivaruntej@gmail.com" },
                ].map((row, idx) => (
                  <div key={idx} className="flex justify-between border-b border-zinc-900 pb-3">
                    <span className="text-sm text-zinc-500">{row.label}</span>
                    <span className="text-sm font-semibold text-zinc-300 text-right">{row.value}</span>
                  </div>
                ))}
              </div>
            </FadeSection>

            <FadeSection variant={fadeRight}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {[
                  {
                    icon: <Briefcase className="w-8 h-8 text-[#ff5500] shrink-0" />,
                    title: "Frontend Intern",
                    sub: "Zetheta Algorithms Pvt. Ltd. — React, Tailwind CSS.",
                  },
                  {
                    icon: <Award className="w-8 h-8 text-[#ff5500] shrink-0" />,
                    title: "ECE Undergrad",
                    sub: "CMR College of Engineering & Technology (2024–2028).",
                  },
                  {
                    icon: <Layers className="w-8 h-8 text-[#ff5500] shrink-0" />,
                    title: "Motion Graphics",
                    sub: "DaVinci Resolve video editing, motion design & creative storytelling.",
                  },
                  {
                    icon: <Cpu className="w-8 h-8 text-[#ff5500] shrink-0" />,
                    title: "Embedded Enthusiast",
                    sub: "Arduino, IoT sensors, hardware automation projects.",
                  },
                ].map((card, idx) => (
                  <motion.div
                    key={idx}
                    whileHover={{ scale: 1.03 }}
                    className="p-6 rounded-xl bg-zinc-950 border border-zinc-900 hover:border-[#ff5500]/30 flex gap-4 transition-all"
                  >
                    {card.icon}
                    <div>
                      <h4 className="font-bold text-sm mb-1">{card.title}</h4>
                      <p className="text-xs text-zinc-500">{card.sub}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </FadeSection>
          </div>
        </div>
      </section>

      {/* ── SKILLS & TOOLS ── */}
      <section id="skills" className="py-28 border-t border-zinc-900/50">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <FadeSection className="text-center mb-16 space-y-4">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#ff5500]">Skills & Tech Stack</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold">Capabilities & Creative Tools</h2>
            <div className="w-12 h-1 bg-[#ff5500] mx-auto rounded-full" />
          </FadeSection>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
            {/* Core Capabilities */}
            <FadeSection variant={fadeLeft} className="p-8 rounded-2xl bg-zinc-950 border border-zinc-900">
              <h3 className="text-xl font-bold flex items-center gap-2 mb-6">
                <Terminal className="w-5 h-5 text-[#ff5500]" />
                Core Capabilities
              </h3>
              <StaggerSection className="flex flex-wrap gap-3">
                {[
                  "MERN Stack / Next.js",
                  "C / Python Programming",
                  "Embedded Systems & Arduino",
                  "HTML5 / CSS3 / Tailwind CSS",
                  "Firebase / Firestore",
                  "Docker / GCP / Vercel",
                  "AI & Prompt Engineering",
                  "Motion Graphics / Video Editing",
                ].map((skill, idx) => (
                  <motion.div
                    key={idx}
                    variants={fadeUp}
                    whileHover={{ scale: 1.05, borderColor: "rgba(255,85,0,0.5)" }}
                    className="px-4 py-3 rounded-xl bg-zinc-900/50 border border-zinc-800 flex items-center gap-2.5 text-sm font-semibold text-zinc-300 cursor-default"
                  >
                    <span className="w-2 h-2 rounded-full bg-[#ff5500]" />
                    {skill}
                  </motion.div>
                ))}
              </StaggerSection>
            </FadeSection>

            {/* Creative Tools */}
            <FadeSection variant={fadeRight} className="p-8 rounded-2xl bg-zinc-950 border border-zinc-900">
              <h3 className="text-xl font-bold flex items-center gap-2 mb-6">
                <Layers className="w-5 h-5 text-[#ff5500]" />
                Creative Tools
              </h3>
              <StaggerSection className="grid grid-cols-2 sm:grid-cols-3 gap-5">
                {tools.map((tool, idx) => (
                  <motion.div
                    key={idx}
                    variants={fadeUp}
                    whileHover={{ y: -4, boxShadow: "0 12px 28px rgba(255,85,0,0.08)", borderColor: "rgba(255,85,0,0.4)" }}
                    className="p-5 rounded-xl bg-zinc-900/50 border border-zinc-800 flex flex-col items-center gap-3 group cursor-default"
                  >
                    <div className="w-14 h-14 flex items-center justify-center">{tool.logo}</div>
                    <span className="text-xs font-bold text-zinc-400 group-hover:text-white transition-colors text-center">{tool.name}</span>
                  </motion.div>
                ))}
              </StaggerSection>
            </FadeSection>
          </div>
        </div>
      </section>

      {/* ── PORTFOLIO ── */}
      <section id="portfolio" className="py-28 border-t border-zinc-900/50">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-16 gap-6">
            <FadeSection className="space-y-4">
              <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#ff5500]">My Work</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold">Creative Projects</h2>
              <div className="w-12 h-1 bg-[#ff5500] rounded-full" />
            </FadeSection>

            <FadeSection delay={0.15}>
              <div className="flex items-center gap-2 bg-zinc-950 p-1.5 border border-zinc-900 rounded-xl">
                {["all", "web", "embedded"].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-5 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all ${
                      activeTab === tab ? "bg-[#ff5500] text-white shadow-md" : "text-zinc-500 hover:text-white"
                    }`}
                  >
                    {tab === "all" ? "All" : tab}
                  </button>
                ))}
              </div>
            </FadeSection>
          </div>

          <StaggerSection className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence>
              {filteredProjects.map((project, index) => (
                <motion.div
                  key={project.title}
                  variants={fadeUp}
                  layout
                  initial="hidden"
                  animate="visible"
                  exit={{ opacity: 0, scale: 0.9 }}
                  whileHover={{ y: -6, boxShadow: "0 20px 40px rgba(255,85,0,0.07)" }}
                  className="group p-8 rounded-2xl bg-zinc-950/60 border border-zinc-900 hover:border-[#ff5500]/30 transition-all duration-300 flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex flex-wrap gap-2">
                        {project.tags.map((tag, tIdx) => (
                          <span key={tIdx} className="px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-[10px] text-zinc-400 font-bold uppercase tracking-wider">
                            {tag}
                          </span>
                        ))}
                      </div>
                      {project.link ? (
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-zinc-500 hover:text-[#ff5500] transition-colors"
                          aria-label={`Open ${project.title}`}
                        >
                          <ExternalLink className="w-5 h-5" />
                        </a>
                      ) : (
                        <span className="text-zinc-700"><ExternalLink className="w-5 h-5" /></span>
                      )}
                    </div>
                    <h3 className="text-xl font-bold group-hover:text-[#ff5500] transition-colors pt-2">{project.title}</h3>
                    <p className="text-zinc-500 text-sm leading-relaxed">{project.description}</p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-zinc-900">
                    {project.link ? (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between group/btn"
                      >
                        <span className="text-xs text-[#ff5500] font-bold uppercase tracking-wider group-hover/btn:underline">
                          View Project
                        </span>
                        <motion.span
                          whileHover={{ x: 4 }}
                          className="p-2 rounded-lg bg-[#ff5500] text-white shadow-md"
                        >
                          <ArrowRight className="w-4 h-4" />
                        </motion.span>
                      </a>
                    ) : (
                      <div className="flex items-center justify-between opacity-40 cursor-not-allowed">
                        <span className="text-xs text-zinc-500 font-bold uppercase tracking-wider">Hardware Project</span>
                        <span className="p-2 rounded-lg bg-zinc-900 border border-zinc-800">
                          <MousePointerClick className="w-4 h-4" />
                        </span>
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </StaggerSection>
        </div>
      </section>

      {/* ── CERTIFICATIONS ── */}
      <section className="py-28 border-t border-zinc-900/50">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <FadeSection className="text-center mb-16 space-y-4">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#ff5500]">Credentials</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold">Certifications & Workshops</h2>
            <div className="w-12 h-1 bg-[#ff5500] mx-auto rounded-full" />
          </FadeSection>

          <StaggerSection className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {certifications.map((cert, index) => (
              <motion.div
                key={index}
                variants={fadeUp}
                whileHover={{ y: -5, borderColor: "rgba(255,85,0,0.35)" }}
                className="p-8 rounded-2xl bg-zinc-950/60 border border-zinc-900 flex flex-col gap-4 transition-all group"
              >
                <div className="w-12 h-12 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-[#ff5500] group-hover:bg-[#ff5500]/10 transition-colors">
                  <Award className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-zinc-200 group-hover:text-[#ff5500] transition-colors mb-1">
                    {cert.title}
                  </h3>
                  <span className="text-xs font-bold text-zinc-500 uppercase tracking-wider">{cert.issuer}</span>
                </div>
                <p className="text-zinc-500 text-sm leading-relaxed">{cert.desc}</p>
              </motion.div>
            ))}
          </StaggerSection>
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section id="contact" className="py-28 border-t border-zinc-900/50">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Left info */}
            <FadeSection variant={fadeLeft} className="space-y-8">
              <div className="space-y-4">
                <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#ff5500]">Get in touch</span>
                <h2 className="text-3xl sm:text-4xl font-extrabold">Let's discuss something great together</h2>
                <div className="w-12 h-1 bg-[#ff5500] rounded-full" />
              </div>
              <p className="text-zinc-500 leading-relaxed max-w-lg">
                Have an upcoming product, custom website, or embedded system requirement? Fill the form and I'll receive
                your message directly on <strong className="text-zinc-300">gamidivaruntej@gmail.com</strong>.
              </p>
              <div className="space-y-4">
                {[
                  { icon: <Mail className="w-5 h-5" />, label: "Email", val: "gamidivaruntej@gmail.com", href: "mailto:gamidivaruntej@gmail.com" },
                  { icon: <Phone className="w-5 h-5" />, label: "Phone", val: "+91 9154042119", href: "tel:+919154042119" },
                  { icon: <MapPin className="w-5 h-5" />, label: "Location", val: "Hyderabad, Telangana, India", href: null },
                ].map((item) => (
                  <div key={item.label} className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-zinc-950 border border-zinc-900 flex items-center justify-center text-[#ff5500]">
                      {item.icon}
                    </div>
                    <div>
                      <span className="text-xs text-zinc-500 uppercase block font-semibold">{item.label}</span>
                      {item.href ? (
                        <a href={item.href} className="text-sm font-semibold hover:text-[#ff5500] transition-colors">{item.val}</a>
                      ) : (
                        <span className="text-sm font-semibold text-zinc-300">{item.val}</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </FadeSection>

            {/* Right form */}
            <FadeSection variant={fadeRight} className="p-8 rounded-2xl bg-zinc-950 border border-zinc-900 relative overflow-hidden">
              <AnimatePresence>
                {isSubmitted && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 bg-zinc-950/95 backdrop-blur-sm flex flex-col items-center justify-center p-6 text-center gap-4 z-10"
                  >
                    <motion.div
                      initial={{ scale: 0.6 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", stiffness: 200 }}
                      className="w-16 h-16 rounded-full bg-[#ff5500]/10 border border-[#ff5500]/30 flex items-center justify-center text-[#ff5500]"
                    >
                      <Send className="w-7 h-7" />
                    </motion.div>
                    <h3 className="text-xl font-bold">Message Sent!</h3>
                    <p className="text-sm text-zinc-500 max-w-xs">I'll get back to you on <strong className="text-zinc-300">gamidivaruntej@gmail.com</strong> soon.</p>
                  </motion.div>
                )}
              </AnimatePresence>

              <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
                {/* Hidden field so EmailJS knows the recipient */}
                <input type="hidden" name="to_email" value="gamidivaruntej@gmail.com" />

                {[
                  { id: "name", label: "Full Name", type: "text", placeholder: "John Doe" },
                  { id: "email", label: "Email Address", type: "email", placeholder: "john@example.com" },
                ].map((field) => (
                  <div key={field.id} className="space-y-2">
                    <label htmlFor={field.id} className="text-xs font-bold uppercase tracking-wider text-zinc-400">{field.label}</label>
                    <input
                      id={field.id}
                      type={field.type}
                      name={field.id}
                      value={formData[field.id as keyof typeof formData]}
                      onChange={handleInputChange}
                      required
                      placeholder={field.placeholder}
                      className="w-full px-4 py-3.5 rounded-xl bg-zinc-900 border border-zinc-800 text-white placeholder-zinc-600 focus:outline-none focus:border-[#ff5500] focus:ring-1 focus:ring-[#ff5500] transition-all text-sm"
                    />
                  </div>
                ))}

                <div className="space-y-2">
                  <label htmlFor="message" className="text-xs font-bold uppercase tracking-wider text-zinc-400">Your Message</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows={4}
                    placeholder="Tell me about your project..."
                    className="w-full px-4 py-3.5 rounded-xl bg-zinc-900 border border-zinc-800 text-white placeholder-zinc-600 focus:outline-none focus:border-[#ff5500] focus:ring-1 focus:ring-[#ff5500] transition-all text-sm resize-none"
                  />
                </div>

                {sendError && (
                  <p className="text-xs text-yellow-400 bg-yellow-400/10 border border-yellow-400/20 px-4 py-2 rounded-lg">{sendError}</p>
                )}

                <motion.button
                  type="submit"
                  disabled={isSending}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full py-4 rounded-xl bg-[#ff5500] hover:bg-[#ff6a00] disabled:opacity-60 text-white font-bold transition-colors duration-300 shadow-lg shadow-[#ff5500]/15 flex items-center justify-center gap-2"
                >
                  {isSending ? "Sending…" : "Send Message"}
                  <Send className="w-4 h-4" />
                </motion.button>
              </form>
            </FadeSection>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="py-12 border-t border-zinc-950 bg-[#040404] text-center space-y-4">
        <motion.span
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-xl font-black tracking-wider block"
        >
          <span className="text-[#ff5500]">GAMIDI VARUN TEJ</span>
        </motion.span>
        <p className="text-xs text-zinc-600">© {new Date().getFullYear()} GAMIDI VARUN TEJ. All rights reserved.</p>
      </footer>
    </div>
  );
}
