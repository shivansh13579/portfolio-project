import React, { useState, useEffect } from "react";
import {
  Menu,
  X,
  Github,
  Linkedin,
  Mail,
  ExternalLink,
  ChevronDown,
  Code,
  Brain,
  Server,
  Zap,
  Cloud,
  Phone,
  ArrowRight,
  Database,
  Cpu,
  Globe,
} from "lucide-react";

const Home = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [formStatus, setFormStatus] = useState("");

  // Personal Links Configuration
  const personalInfo = {
    name: "Shivam Singh",
    email: "shivansh0975@gmail.com",
    phone: "+91 9306585702",
    github: "https://github.com/shivansh13579",
    linkedin: "https://www.linkedin.com/in/shivam-kumar-223ba9263/",
  };

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["home", "services", "projects", "contact"];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (
            scrollPosition >= offsetTop &&
            scrollPosition < offsetTop + offsetHeight
          ) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsMenuOpen(false);
    }
  };

  const services = [
    {
      icon: <Code className="w-6 h-6" />,
      title: "Full Stack Web Development",
      description:
        "Building scalable applications with MERN stack, Next.js, and modern frameworks.",
    },
    {
      icon: <Brain className="w-6 h-6" />,
      title: "AI & LLM Solutions",
      description:
        "Chatbots, RAG pipelines, LangChain, and intelligent automation systems.",
    },
    {
      icon: <Server className="w-6 h-6" />,
      title: "Backend & API Development",
      description:
        "Node.js, Express.js, FastAPI with secure authentication and scalable architecture.",
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: "Automation & Integrations",
      description:
        "WhatsApp, Email, Payment APIs, and workflow automation solutions.",
    },
    {
      icon: <Cloud className="w-6 h-6" />,
      title: "Firebase & Cloud Solutions",
      description:
        "Cloud-based applications with real-time databases and authentication.",
    },
  ];

  const projects = [
    {
      title: "Mitkart Ecommerce",
      description:
        "Full-fledged ecommerce platform serving 1,000+ users with advanced filtering and secure checkout.",
      tech: ["React.js", "Firebase", "Redux Toolkit"],
      category: "Web",
      github: personalInfo.github,
      demo: "https://mitkart.com/",
      image:
        "https://res.cloudinary.com/dob0mslox/image/upload/v1770966666/ypgsreubmko9uiha0f4c.png",
      features: [
        // "Advanced filtering system",
        // "Secure user authentication",
        // "Redux state management",
      ],
    },
    {
      title: "Health Care Chatbot",
      description:
        "AI-powered healthcare assistant providing intelligent context-aware responses for medical queries.",
      tech: ["React.js", "Node.js", "OpenAI", "SQL"],
      category: "AI",
      github: personalInfo.github,
      demo: "https://cuecare.meanrev.com/Login",
      image:
        "https://res.cloudinary.com/dob0mslox/image/upload/v1770966665/otgk0md5trtwqkeet3ds.png",
      features: [
        // "Secure authentication with JWT",
        // "OpenAI integration",
        // "Admin configuration panels",
      ],
    },
    {
      title: "Veda Structure",
      description:
        "A comprehensive Vedic astrology and ritual services platform featuring online Puja, Yagya, Homa, Japa, and Path bookings, an admin management system, and secure online payments.",
      tech: ["React.js", "Node.js", "PostgreSQL", "Cashfree"],
      category: "Full Stack",
      github: personalInfo.github,
      demo: "https://vedastructure.com",
      image:
        "https://res.cloudinary.com/dob0mslox/image/upload/f_auto/q_auto/hdf6jgb6lnsb3aayo42x.png",
      features: [
        // "Dynamic Puja, Yagya, Homa, Japa, and Path service catalogues",
        // "Admin dashboard for managing services, categories, pricing, Samagri, and FAQs",
        // "Dynamic single-page ritual booking flows",
        // "Cashfree payment gateway integration",
        // "Service-specific pricing and availability management",
        // "SEO management and responsive user interface",
      ],
    },
    {
      title: "Delta Box Automation",
      description:
        "Advanced workflow automation platform with AI-driven features and Google Calendar sync.",
      tech: ["Node.js", "OpenAI", "Google API"],
      category: "Automation",
      github: personalInfo.github,
      demo: "https://face.devmnrv.com/Login",
      image:
        "https://res.cloudinary.com/dob0mslox/image/upload/v1770966664/y2tvphtkkbdf2t0jh1vc.png",
      features: [
        // "Google Calendar API integration",
        // "AI resume parsing",
        // "Automated event creation",
      ],
    },
  ];

  const filteredProjects =
    selectedCategory === "All"
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormStatus("loading");

    setTimeout(() => {
      setFormStatus("success");
      setFormData({ name: "", email: "", message: "" });
      setTimeout(() => setFormStatus(""), 3000);
    }, 1500);
  };

  return (
    <div className={`${isDarkMode ? "dark" : ""} font-sans antialiased`}>
      <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-50 transition-colors duration-300">
        {/* Navigation */}
        <nav className="fixed top-0 w-full bg-white/80 dark:bg-zinc-950/80 backdrop-blur-md z-50 border-b border-zinc-200 dark:border-zinc-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-20">
              <div className="text-xl font-bold tracking-tight flex items-center gap-2">
                <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-violet-600 rounded-lg flex items-center justify-center text-white font-bold">
                  S
                </div>
                <span className="text-zinc-800 dark:text-zinc-200">
                  Shivam.Dev
                </span>
              </div>

              {/* Desktop Menu */}
              <div className="hidden md:flex space-x-8 items-center">
                {["home", "services", "projects", "contact"].map((item) => (
                  <button
                    key={item}
                    onClick={() => scrollToSection(item)}
                    className={`capitalize text-sm font-medium transition-colors duration-200 ${
                      activeSection === item
                        ? "text-blue-600 dark:text-blue-400"
                        : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white"
                    }`}
                  >
                    {item}
                  </button>
                ))}
                <button
                  onClick={() => setIsDarkMode(!isDarkMode)}
                  className="p-2 rounded-full bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  {isDarkMode ? "☀️" : "🌙"}
                </button>
              </div>

              {/* Mobile Menu Toggle */}
              <div className="md:hidden flex items-center gap-4">
                <button
                  onClick={() => setIsDarkMode(!isDarkMode)}
                  className="p-2 rounded-full bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400"
                >
                  {isDarkMode ? "☀️" : "🌙"}
                </button>
                <button
                  onClick={() => setIsMenuOpen(!isMenuOpen)}
                  className="p-2 text-zinc-600 dark:text-zinc-400"
                >
                  {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
              </div>
            </div>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden absolute top-20 left-0 w-full bg-white dark:bg-zinc-950 border-b border-zinc-200 dark:border-zinc-800 animate-fadeIn">
              <div className="flex flex-col p-4 space-y-4">
                {["home", "services", "projects", "contact"].map((item) => (
                  <button
                    key={item}
                    onClick={() => scrollToSection(item)}
                    className="text-left px-4 py-3 rounded-lg text-lg font-medium text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900 hover:text-blue-600 dark:hover:text-blue-400 capitalize"
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
          )}
        </nav>

        {/* Hero Section (Redesigned) */}
        <section
          id="home"
          className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20"
        >
          {/* Enhanced Background */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-500/10 dark:bg-blue-600/10 rounded-full blur-[120px] animate-pulse"></div>
            <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-violet-500/10 dark:bg-violet-600/10 rounded-full blur-[120px] animate-pulse delay-1000"></div>
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
              {/* Left Column: Text */}
              <div className="text-center lg:text-left space-y-8 animate-fadeIn">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 text-sm font-medium border border-blue-100 dark:border-blue-900/50">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                  </span>
                  Available for new projects
                </div>

                <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-tight">
                  Building the Future with{" "}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-violet-600 to-blue-600 bg-size-200 animate-gradient">
                    AI & Web
                  </span>
                </h1>

                <p className="text-lg md:text-xl text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                  I'm{" "}
                  <span className="font-semibold text-zinc-900 dark:text-white">
                    {personalInfo.name}
                  </span>
                  . I transform complex problems into elegant solutions using
                  modern web technologies and artificial intelligence.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                  <button
                    onClick={() => scrollToSection("projects")}
                    className="px-8 py-4 bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 rounded-full font-bold hover:shadow-lg hover:shadow-blue-500/20 hover:-translate-y-1 transition-all flex items-center justify-center gap-2 group"
                  >
                    View My Work
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                  <div className="flex items-center gap-4 justify-center">
                    <a
                      href={personalInfo.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-4 rounded-full bg-zinc-100 dark:bg-zinc-800/50 text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-white hover:bg-white dark:hover:bg-zinc-800 transition-all border border-zinc-200 dark:border-zinc-700 hover:border-zinc-300 dark:hover:border-zinc-600"
                    >
                      <Github className="w-5 h-5" />
                    </a>
                    <a
                      href={personalInfo.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-4 rounded-full bg-zinc-100 dark:bg-zinc-800/50 text-zinc-600 dark:text-zinc-400 hover:text-[#0077b5] hover:bg-white dark:hover:bg-zinc-800 transition-all border border-zinc-200 dark:border-zinc-700 hover:border-zinc-300 dark:hover:border-zinc-600"
                    >
                      <Linkedin className="w-5 h-5" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Right Column: Visuals (Floating Cards/Icons) */}
              <div className="hidden lg:block relative h-[500px] w-full animate-float">
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-gradient-to-tr from-blue-500/20 to-violet-500/20 rounded-full blur-3xl"></div>

                {/* Center Element */}
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                  <div className="w-32 h-32 bg-white dark:bg-zinc-900 rounded-3xl shadow-2xl flex items-center justify-center border border-zinc-100 dark:border-zinc-800 relative z-10">
                    <span className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-violet-600 bg-clip-text text-transparent">
                      SS
                    </span>
                  </div>
                </div>

                {/* Orbiting Elements */}
                <div className="absolute top-20 left-20 p-4 bg-white dark:bg-zinc-800 rounded-2xl shadow-xl border border-zinc-100 dark:border-zinc-700 animate-bounce delay-100">
                  <Code className="w-8 h-8 text-blue-500" />
                </div>
                <div className="absolute bottom-32 right-20 p-4 bg-white dark:bg-zinc-800 rounded-2xl shadow-xl border border-zinc-100 dark:border-zinc-700 animate-bounce delay-300">
                  <Brain className="w-8 h-8 text-violet-500" />
                </div>
                <div className="absolute top-1/2 right-10 p-4 bg-white dark:bg-zinc-800 rounded-2xl shadow-xl border border-zinc-100 dark:border-zinc-700 animate-bounce delay-500">
                  <Database className="w-8 h-8 text-green-500" />
                </div>
                <div className="absolute bottom-20 left-32 p-4 bg-white dark:bg-zinc-800 rounded-2xl shadow-xl border border-zinc-100 dark:border-zinc-700 animate-bounce delay-700">
                  <Zap className="w-8 h-8 text-yellow-500" />
                </div>

                {/* Decorative Lines */}
                <svg
                  className="absolute inset-0 w-full h-full pointer-events-none opacity-20 dark:opacity-10"
                  viewBox="0 0 100 100"
                >
                  <circle
                    cx="50"
                    cy="50"
                    r="20"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="0.5"
                    strokeDasharray="4 4"
                  />
                  <circle
                    cx="50"
                    cy="50"
                    r="35"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="0.5"
                    strokeDasharray="4 4"
                  />
                </svg>
              </div>
            </div>

            <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce opacity-50">
              <ChevronDown className="w-6 h-6" />
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section id="services" className="py-24 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-bold mb-4">
                Technical Expertise
              </h2>
              <p className="text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
                Comprehensive solutions ranging from foundational web
                architecture to advanced AI implementations.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {services.map((service, index) => (
                <div
                  key={index}
                  className="group p-8 bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 hover:border-blue-500/50 dark:hover:border-blue-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/5 hover:-translate-y-1"
                >
                  <div className="w-12 h-12 mb-6 bg-blue-50 dark:bg-blue-900/20 rounded-xl flex items-center justify-center text-blue-600 dark:text-blue-400 group-hover:scale-110 transition-transform duration-300">
                    {service.icon}
                  </div>
                  <h3 className="text-xl font-bold mb-3 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed">
                    {service.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Projects Section (Updated with Images) */}
        <section
          id="projects"
          className="py-24 bg-zinc-50/50 dark:bg-zinc-900/50"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row justify-between items-center mb-16 gap-6">
              <div>
                <h2 className="text-3xl md:text-5xl font-bold mb-4">
                  Featured Projects
                </h2>
                <p className="text-zinc-600 dark:text-zinc-400">
                  A selection of my recent work in Web & AI.
                </p>
              </div>

              {/* Filter Tabs */}
              <div className="flex gap-2 p-1 bg-zinc-200 dark:bg-zinc-800 rounded-xl overflow-x-auto">
                {["All", "Web", "AI", "Automation"].map((category) => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-6 py-2 rounded-lg text-sm font-medium transition-all whitespace-nowrap ${
                      selectedCategory === category
                        ? "bg-white dark:bg-zinc-700 text-zinc-900 dark:text-white shadow-sm"
                        : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white"
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProjects.map((project, index) => (
                <div
                  key={index}
                  className="flex flex-col bg-white dark:bg-zinc-900 rounded-2xl overflow-hidden border border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700 transition-all duration-300 group hover:shadow-2xl hover:shadow-zinc-200/50 dark:hover:shadow-black/50"
                >
                  {/* Project Image Area */}
                  <div className="relative w-full h-48 overflow-hidden bg-zinc-100 dark:bg-zinc-800">
                    <div className="absolute inset-0 bg-zinc-900/10 group-hover:bg-transparent transition-all z-10" />
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                    />
                    <span className="absolute top-4 right-4 z-20 px-3 py-1 text-xs font-bold bg-white/90 dark:bg-black/80 backdrop-blur text-zinc-900 dark:text-white rounded-full shadow-sm">
                      {project.category}
                    </span>
                  </div>

                  <div className="p-6 flex-1 flex flex-col">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-xl font-bold group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                        {project.title}
                      </h3>
                      <div className="flex gap-2 shrink-0">
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noreferrer"
                          className="text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors"
                        >
                          <Github size={18} />
                        </a>
                        <a
                          href={project.demo}
                          className="text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors"
                        >
                          <ExternalLink size={18} />
                        </a>
                      </div>
                    </div>

                    <p className="text-zinc-600 dark:text-zinc-400 text-sm mb-6 leading-relaxed line-clamp-3">
                      {project.description}
                    </p>

                    <div className="space-y-2 mb-6 mt-auto">
                      {project.features.map((feature, i) => (
                        <div
                          key={i}
                          className="flex items-start gap-2 text-xs text-zinc-500 dark:text-zinc-400"
                        >
                          <div className="min-w-[4px] h-[4px] mt-1.5 rounded-full bg-blue-500"></div>
                          {feature}
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-wrap gap-2 pt-4 border-t border-zinc-100 dark:border-zinc-800 mt-auto">
                      {project.tech.map((tech, i) => (
                        <span
                          key={i}
                          className="text-[10px] uppercase tracking-wider font-semibold text-zinc-500 dark:text-zinc-400 bg-zinc-100 dark:bg-zinc-800 px-2 py-1 rounded-md"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-24 relative">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-16">
              {/* Contact Info */}
              <div>
                <h2 className="text-4xl font-bold mb-6">Let's Connect</h2>
                <p className="text-zinc-600 dark:text-zinc-400 mb-10 leading-relaxed">
                  I'm currently open to new opportunities. Whether you have a
                  question, a project idea, or just want to say hi, I'll try my
                  best to get back to you!
                </p>

                <div className="space-y-6">
                  <a
                    href={`mailto:${personalInfo.email}`}
                    className="flex items-center gap-4 group"
                  >
                    <div className="w-12 h-12 rounded-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center text-zinc-600 dark:text-zinc-400 group-hover:bg-blue-500 group-hover:text-white transition-colors">
                      <Mail size={20} />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-zinc-500">Email</p>
                      <p className="text-zinc-900 dark:text-zinc-200 font-medium group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                        {personalInfo.email}
                      </p>
                    </div>
                  </a>

                  <a
                    href={`tel:${personalInfo.phone}`}
                    className="flex items-center gap-4 group"
                  >
                    <div className="w-12 h-12 rounded-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center text-zinc-600 dark:text-zinc-400 group-hover:bg-green-500 group-hover:text-white transition-colors">
                      <Phone size={20} />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-zinc-500">Phone</p>
                      <p className="text-zinc-900 dark:text-zinc-200 font-medium group-hover:text-green-600 dark:group-hover:text-green-400 transition-colors">
                        {personalInfo.phone}
                      </p>
                    </div>
                  </a>

                  <a
                    href={personalInfo.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 group"
                  >
                    <div className="w-12 h-12 rounded-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center text-zinc-600 dark:text-zinc-400 group-hover:bg-[#0077b5] group-hover:text-white transition-colors">
                      <Linkedin size={20} />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-zinc-500">
                        LinkedIn
                      </p>
                      <p className="text-zinc-900 dark:text-zinc-200 font-medium group-hover:text-[#0077b5] dark:group-hover:text-[#0077b5] transition-colors">
                        View Profile
                      </p>
                    </div>
                  </a>

                  <a
                    href={personalInfo.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 group"
                  >
                    <div className="w-12 h-12 rounded-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center text-zinc-600 dark:text-zinc-400 group-hover:bg-black group-hover:text-white transition-colors">
                      <Github size={20} />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-zinc-500">
                        GitHub
                      </p>
                      <p className="text-zinc-900 dark:text-zinc-200 font-medium group-hover:text-black dark:group-hover:text-white transition-colors">
                        View Repositories
                      </p>
                    </div>
                  </a>
                </div>
              </div>

              {/* Form */}
              <div className="bg-white dark:bg-zinc-900 p-8 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-xl shadow-zinc-200/50 dark:shadow-none">
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label className="block text-sm font-medium mb-2 text-zinc-700 dark:text-zinc-300">
                      Name
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      className="w-full px-4 py-3 bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                      placeholder="John Doe"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2 text-zinc-700 dark:text-zinc-300">
                      Email
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      className="w-full px-4 py-3 bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                      placeholder="john@example.com"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2 text-zinc-700 dark:text-zinc-300">
                      Message
                    </label>
                    <textarea
                      required
                      rows="4"
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      className="w-full px-4 py-3 bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none"
                      placeholder="Tell me about your project..."
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={formStatus === "loading"}
                    className="w-full py-4 bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 rounded-xl font-bold hover:opacity-90 transition-all disabled:opacity-50 flex items-center justify-center gap-2"
                  >
                    {formStatus === "loading" ? (
                      "Sending..."
                    ) : (
                      <>
                        Send Message <ArrowRight size={18} />
                      </>
                    )}
                  </button>

                  {formStatus === "success" && (
                    <div className="p-3 bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400 text-sm font-medium rounded-lg text-center">
                      Message sent successfully!
                    </div>
                  )}
                </form>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-8 border-t border-zinc-200 dark:border-zinc-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-zinc-500 dark:text-zinc-500 text-sm">
              © 2025 {personalInfo.name}. All rights reserved.
            </p>
            <div className="flex gap-6">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noreferrer"
                className="text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors text-sm"
              >
                GitHub
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noreferrer"
                className="text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors text-sm"
              >
                LinkedIn
              </a>
              <a
                href={`mailto:${personalInfo.email}`}
                className="text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors text-sm"
              >
                Email
              </a>
            </div>
          </div>
        </footer>

        <style jsx>{`
          @keyframes float {
            0%,
            100% {
              transform: translateY(0);
            }
            50% {
              transform: translateY(-20px);
            }
          }
          @keyframes fadeIn {
            from {
              opacity: 0;
              transform: translateY(20px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
          @keyframes gradient {
            0% {
              background-position: 0% 50%;
            }
            50% {
              background-position: 100% 50%;
            }
            100% {
              background-position: 0% 50%;
            }
          }
          .animate-float {
            animation: float 6s ease-in-out infinite;
          }
          .animate-fadeIn {
            animation: fadeIn 1s ease-out forwards;
          }
          .animate-gradient {
            background-size: 200% auto;
            animation: gradient 3s linear infinite;
          }
          html {
            scroll-behavior: smooth;
          }
        `}</style>
      </div>
    </div>
  );
};

export default Home;
