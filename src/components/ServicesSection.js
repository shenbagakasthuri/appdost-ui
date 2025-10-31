import React from "react";
import { motion } from "framer-motion";

const ServicesSection = () => {
  const services = [
    {
      icon: "📱",
      title: "Android App Development",
      desc: "Custom Android applications built with the latest technologies to bring your ideas to life.",
      points: ["Native & Hybrid Apps", "Play Store Deployment", "Maintenance & Support"],
      gradient: "from-[#6F2DA8] to-[#00CCFF]",
    },
    {
      icon: "🌐",
      title: "Web Development",
      desc: "Responsive and scalable web applications tailored to your business needs.",
      points: ["Responsive Design", "E-commerce Solutions", "Progressive Web Apps"],
      gradient: "from-[#00CCFF] to-[#0D98BA]",
    },
    {
      icon: "🎨",
      title: "UI/UX Development",
      desc: "Beautiful, intuitive user interfaces that enhance user experience and engagement.",
      points: ["User Research", "Wireframing", "Brand Identity"],
      gradient: "from-[#0D98BA] to-[#6F2DA8]",
    },
    {
      icon: "💼",
      title: "CRM Software",
      desc: "Comprehensive CRM solutions to manage customer relationships and boost productivity.",
      points: ["Custom Development", "Integration Services", "Training & Support"],
      gradient: "from-[#6F2DA8] to-[#00CCFF]",
    },
    {
      icon: "☁️",
      title: "Cloud Solutions",
      desc: "Scalable cloud infrastructure and migration services for modern businesses.",
      points: ["AWS, Azure, GCP", "Migration Services", "Performance Tuning"],
      gradient: "from-[#0D98BA] to-[#6F2DA8]",
    },
    {
      icon: "🔒",
      title: "Cybersecurity",
      desc: "Protect your business with robust security solutions and best practices.",
      points: ["Security Audits", "Penetration Testing", "Compliance"],
      gradient: "from-[#00CCFF] to-[#6F2DA8]",
    },
  ];

  const process = [
    {
      step: "1",
      title: "Discovery & Planning",
      desc: "We deep dive into your requirements, analyze competitors, and create a comprehensive roadmap with clear milestones.",
    },
    {
      step: "2",
      title: "Design & Prototype",
      desc: "Our design team creates intuitive wireframes and stunning UI mockups that bring your vision to life.",
    },
    {
      step: "3",
      title: "Development & Testing",
      desc: "Our expert developers write clean, scalable code while QA ensures flawless functionality across all devices.",
    },
    {
      step: "4",
      title: "Deployment & Support",
      desc: "We handle deployment and provide ongoing maintenance, updates, and 24/7 technical support.",
    },
  ];

  return (
    <section
      id="services"
      className="min-h-screen py-20 px-6 md:px-16 bg-gradient-to-br from-[#EAF9FF] via-[#F8F5FF] to-[#EAF9FF] text-gray-800"
    >
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-center mb-16"
      >
        <h2 className="text-4xl md:text-5xl font-bold text-[#6F2DA8] mb-4">
          Our <span className="text-[#0D98BA]">Services</span>
        </h2>
        <p className="text-lg md:text-xl text-gray-700 max-w-3xl mx-auto">
          We deliver end-to-end IT solutions that drive business growth and digital transformation.
        </p>
      </motion.div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 mb-24">
        {services.map((service, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.15, duration: 0.8 }}
            className="rounded-3xl shadow-lg hover:shadow-2xl transition-transform duration-500 transform hover:-translate-y-2 bg-white/70 backdrop-blur-md border border-white/40 overflow-hidden flex flex-col h-[400px]"
          >
            <div
              className={`p-6 bg-gradient-to-r ${service.gradient} text-white text-center`}
            >
              <div className="text-5xl mb-3 drop-shadow-lg">{service.icon}</div>
              <h3 className="text-2xl font-bold">{service.title}</h3>
            </div>
            <div className="p-6 flex flex-col justify-between flex-grow">
              <div>
                <p className="text-gray-700 mb-3 text-sm">{service.desc}</p>
                <ul className="text-sm text-gray-600 space-y-1">
                  {service.points.map((point, i) => (
                    <li
                      key={i}
                      className="before:content-['✔'] before:mr-2 before:text-[#6F2DA8]"
                    >
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* New Development Process Section */}
      <div className="bg-gradient-to-b from-[#1F2A44] to-[#2E3A5E] py-20 px-6 md:px-16 rounded-3xl shadow-lg text-white">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-center mb-16"
        >
          <h3 className="text-3xl md:text-4xl font-bold mb-4 text-[#00CCFF]">
            Our Development Process
          </h3>
          <p className="text-lg text-gray-300 max-w-3xl mx-auto">
            A proven methodology that ensures quality, efficiency, and client satisfaction.
          </p>
        </motion.div>

        {/* Stack Process Cards */}
        <div className="space-y-10 max-w-5xl mx-auto">
          {process.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2, duration: 0.9 }}
              className="relative bg-white/10 backdrop-blur-md border border-[#00CCFF]/30 rounded-xl p-6 shadow-md hover:shadow-[#00CCFF]/40 hover:scale-[1.02] transition-all duration-500"
            >
              {/* Step Number Outside */}
              <div className="absolute -left-8 top-1/2 transform -translate-y-1/2 bg-[#00CCFF] w-12 h-12 rounded-full flex items-center justify-center text-white font-bold shadow-lg">
                {step.step}
              </div>

              <div className="ml-8">
                <h4 className="text-2xl font-semibold text-[#00CCFF] mb-2">
                  {step.title}
                </h4>
                <p className="text-gray-200 leading-relaxed">{step.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};




export default ServicesSection;
