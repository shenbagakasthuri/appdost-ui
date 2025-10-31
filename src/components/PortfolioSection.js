import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import beuLogo from "../assets/beu_logo.png";
import devskillLogo from "../assets/devedge-logo.png";
import weddingLogo from "../assets/twc-logo.png";


const PortfolioSection = () => {
  // ---------- FEATURED PROJECTS ----------
  const featuredProjects = [
    {
      image: beuLogo, // add your logo here
      title: "AI-Powered Educational Platform",
      subtitle: "BEU Mate - Bihar Engineering",
      desc: "An AI-powered study companion for B.Tech students offering personalized learning, career guidance, and placement preparation.",
      tags: ["React Native", "Node.js", "AI/ML"],
      links: ["📱 Play Store", "🌐 Website"],
      category: "Educational Platform",
      gradient: "from-[#6F2DA8] to-[#00CCFF]",
    },
    {
      image: devskillLogo,
      title: "Devskillquest",
      subtitle: "Interactive Learning Platform",
      desc: "An interactive platform for aspiring developers to master coding skills through real projects and guided challenges.",
      tags: ["Next.js", "TypeScript", "PostgreSQL"],
      links: ["🌐 Website"],
      category: "Learning Platform",
      gradient: "from-[#0D98BA] to-[#6F2DA8]",
    },
    {
      image: weddingLogo,
      title: "Wedding Planning Portal",
      subtitle: "The Weddings Chapter",
      desc: "A premium wedding planning platform connecting couples with top vendors, venues, and services featuring interactive portfolios.",
      tags: ["PHP", "Laravel", "MySQL"],
      links: ["🌐 Website"],
      category: "Wedding Portal",
      gradient: "from-[#00CCFF] to-[#6F2DA8]",
    },
  ];

  // ---------- OPEN SOURCE PROJECTS ----------
  const openSourceProjects = [
    {
      icon: "🤖",
      title: "DeepFake Detection",
      subtitle: "AI/ML Summer Internship Project",
      desc: "Advanced deep learning model detecting manipulated media using neural networks.",
      tags: ["AI/ML", "Jupyter"],
      link: "View on GitHub →",
    },
    {
      icon: "🐍",
      title: "NooBot",
      subtitle: "Python Automation Bot",
      desc: "Smart automation bot built with Python for workflow automation and data processing.",
      tags: ["Python", "Automation"],
      link: "View on GitHub →",
    },
    {
      icon: "📚",
      title: "EduTools",
      subtitle: "Educational Web Platform",
      desc: "Interactive web tools for students and teachers to enhance learning engagement.",
      tags: ["HTML/CSS", "Education"],
      link: "View on GitHub →",
    },
    {
      icon: "💬",
      title: "DialogFlow Chatbot",
      subtitle: "Conversational AI Assistant",
      desc: "AI chatbot using DialogFlow ES for NLP and automated support.",
      tags: ["DialogFlow", "NLP"],
      link: "View on GitHub →",
    },
  ];

  // ---------- TECHNOLOGIES WE MASTER ----------
  const technologies = [
    { icon: "⚛️", name: "React" },
    { icon: "🟢", name: "Node.js" },
    { icon: "🐍", name: "Python" },
    { icon: "🍃", name: "MongoDB" },
    { icon: "☁️", name: "AWS" },
    { icon: "🐳", name: "Docker" },
    { icon: "📱", name: "Kotlin" },
    { icon: "💙", name: "TypeScript" },
  ];

  return (
    <section
      id="portfolio"
      className="min-h-screen py-20 px-6 md:px-16 bg-gradient-to-b from-[#EAF9FF] via-[#F8F5FF] to-[#EAF9FF] text-gray-800"
    >
      {/* ===== FEATURED PROJECTS ===== */}
<motion.div
  initial={{ opacity: 0, y: 30 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 1 }}
  className="text-center mb-16"
>
  <h2 className="text-4xl md:text-5xl font-bold text-[#6F2DA8] mb-3">
    Our <span className="text-[#0D98BA]">Featured Projects</span>
  </h2>
  <p className="text-lg text-gray-700 max-w-3xl mx-auto">
    Real solutions for real businesses - explore our successful projects.
  </p>
</motion.div>

{/* Featured Projects Grid */}
<div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-20">
  {featuredProjects.map((project, index) => (
    <motion.div
      key={index}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.15, duration: 0.8 }}
      className="rounded-3xl bg-white/80 backdrop-blur-lg shadow-lg hover:shadow-2xl border border-white/40 transition-all duration-500 hover:-translate-y-2 overflow-hidden flex flex-col"
    >
      {/* ---------- Image Section ---------- */}
      <div className="relative w-full overflow-hidden">
        <img
          src={project.image}
          alt={project.title}
          className="w-100 h-150 object-cover transform transition-transform duration-700 hover:scale-110"
        />
        <div
          className={`absolute inset-0 bg-gradient-to-t ${project.gradient} opacity-30`}
        ></div>
      </div>

      {/* ---------- Content Section ---------- */}
      <div className="p-6 flex flex-col justify-between flex-grow">
        <div>
          <h3 className="text-xl font-bold text-[#6F2DA8] mb-1">
            {project.title}
          </h3>
          <p className="text-sm text-[#0D98BA] font-semibold mb-3">
            {project.subtitle}
          </p>
          <p className="text-gray-700 mb-4 text-sm leading-relaxed">
            {project.desc}
          </p>
        </div>

        {/* ---------- Tags ---------- */}
        <div className="flex flex-wrap gap-2 mb-3">
          {project.tags.map((tag, i) => (
            <span
              key={i}
              className="text-xs font-medium bg-[#EAF9FF] text-[#6F2DA8] px-3 py-1 rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* ---------- Links ---------- */}
        <div className="flex flex-wrap gap-3 text-sm text-[#0D98BA] font-semibold">
          {project.links.map((link, i) => (
            <span key={i} className="hover:underline cursor-pointer">
              {link}
            </span>
          ))}
        </div>

        {/* ---------- Category ---------- */}
        <p className="mt-4 text-xs text-gray-500 italic text-right">
          {project.category}
        </p>
      </div>
    </motion.div>
  ))}
</div>


      {/* ===== TECHNOLOGIES SECTION ===== */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-center mb-20"
      >
        <h3 className="text-3xl font-bold text-[#6F2DA8] mb-4">
          Technologies We Master
        </h3>
        <p className="text-gray-700 mb-10">
          We leverage cutting-edge technologies to build robust, scalable, and innovative solutions.
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-8 gap-6 justify-items-center">
          {technologies.map((tech, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.1 }}
              className="bg-white/70 backdrop-blur-md border border-white/40 rounded-2xl shadow-md hover:shadow-lg p-4 w-24 h-24 flex flex-col items-center justify-center text-[#6F2DA8]"
            >
              <span className="text-3xl mb-2">{tech.icon}</span>
              <span className="text-xs font-semibold">{tech.name}</span>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* ===== LATEST UPDATES ===== */}
      <div className="bg-gradient-to-r from-[#1F2A44] to-[#2E3A5E] py-16 px-6 md:px-16 text-white rounded-3xl shadow-lg mb-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-center mb-10"
        >
          <h3 className="text-3xl font-bold mb-3 text-[#00CCFF]">
            Latest Updates
          </h3>
          <p className="text-lg text-gray-300">
            Stay informed with our latest insights, tech trends, and industry expertise.
          </p>
        </motion.div>

        <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-8 max-w-4xl mx-auto shadow-inner">
          <div className="text-5xl mb-4">📝</div>
          <h4 className="text-xl font-bold mb-2 text-[#00CCFF]">
            Design — 12 min read
          </h4>
          <p className="text-gray-200 text-sm mb-4 leading-relaxed">
            Explore modern UI/UX design strategies, accessibility practices, and performance optimization insights.
          </p>
          <div className="flex items-center justify-between text-sm text-gray-300">
            <p>By AppDost Team — Oct 12, 2025</p>
            <a href="#" className="text-[#00CCFF] hover:underline font-medium">
              Read Article →
            </a>
          </div>
        </div>

        <div className="text-center mt-10">
          <button className="px-6 py-3 bg-gradient-to-r from-[#6F2DA8] to-[#00CCFF] text-white font-semibold rounded-full shadow-md hover:shadow-lg transition-all">
            View All Articles
          </button>
        </div>
      </div>

      {/* ===== CTA: READY TO START ===== */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-center bg-gradient-to-r from-[#6F2DA8] to-[#00CCFF] text-white py-16 px-6 rounded-3xl shadow-lg"
      >
        <h3 className="text-3xl font-bold mb-3">
          Ready to Start Your Project?
        </h3>
        <p className="text-lg text-white/90 mb-6 max-w-2xl mx-auto">
          Let's discuss how we can help transform your ideas into reality with cutting-edge technology and expert development.
        </p>
        <div className="flex justify-center gap-4 flex-wrap">
          <button className="px-6 py-3 bg-white text-[#6F2DA8] font-semibold rounded-full shadow-md hover:bg-[#EAF9FF] transition-all">
            Get Free Consultation →
          </button>
          <button className="px-6 py-3 bg-transparent border border-white text-white font-semibold rounded-full hover:bg-white hover:text-[#6F2DA8] transition-all">
            View Our Services
          </button>
        </div>
      </motion.div>
    </section>
  );
};

export default PortfolioSection;
