import React from "react";
import { motion } from "framer-motion";

const About = () => {
  const expertise = [
    {
      icon: "🎨",
      title: "UI/UX Design Excellence",
      desc: "Crafting intuitive, user-centric designs that guarantee exceptional user satisfaction and engagement. We believe great design is invisible—it just works.",
    },
    {
      icon: "💻",
      title: "Custom Software Development",
      desc: "Building robust, scalable enterprise solutions tailored to your unique business requirements. From concept to deployment, we deliver excellence at every stage.",
    },
    {
      icon: "🌐",
      title: "Web Application Development",
      desc: "Creating responsive, high-performance web applications using the latest frameworks and technologies. Your digital presence, perfected.",
    },
    {
      icon: "📱",
      title: "Mobile App Development",
      desc: "Developing native and cross-platform mobile applications that users love. iOS, Android, or hybrid—we've got you covered.",
    },
    {
      icon: "🔧",
      title: "Full-Stack Development",
      desc: "End-to-end development expertise covering frontend elegance, backend power, database optimization, and cloud infrastructure.",
    },
    {
      icon: "🚀",
      title: "Digital Transformation Consulting",
      desc: "Strategic guidance to help businesses navigate their digital journey, from legacy system modernization to cloud migration.",
    },
  ];

  const whyChoose = [
    "✅ Complete Lifecycle Expertise — From ideation to deployment and beyond",
    "✅ Cutting-Edge Technology Stack — We work with the latest tools and frameworks",
    "✅ Agile Development Process — Fast iterations, continuous feedback, rapid delivery",
    "✅ Quality-First Approach — Rigorous testing and code reviews ensure excellence",
    "✅ Scalable Solutions — Built to grow with your business",
    "✅ Client-Centric Focus — Your success is our success",
  ];

  return (
    <section
      id="about"
      className="min-h-screen py-20 px-6 md:px-16 bg-gradient-to-br from-[#EAF9FF] via-[#F8F5FF] to-[#EAF9FF] text-gray-800"
    >
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-center mb-16"
      >
        <div className="text-6xl mb-4">🚀</div>
        <h2 className="text-4xl md:text-5xl font-bold text-[#6F2DA8] mb-3">
          About <span className="text-[#0D98BA]">AppDost</span>
        </h2>
        <p className="text-lg md:text-xl text-[#555] font-medium max-w-3xl mx-auto">
          Your Trusted Partner for Complete Digital Transformation
        </p>
        <p className="text-base md:text-lg text-gray-600 mt-4 max-w-3xl mx-auto leading-relaxed">
          AppDost is your trusted partner for complete digital transformation.
          We are a dynamic, innovation-driven IT solutions provider specializing
          in turning visionary ideas into powerful, market-ready products. Our
          mission is to empower businesses with cutting-edge technology
          solutions that drive growth, enhance user experiences, and create
          lasting digital impact.
        </p>
      </motion.div>

      {/* What We Do Section */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2 }}
        className="mb-12 text-center"
      >
        <h3 className="text-3xl md:text-4xl font-bold text-[#0D98BA] mb-6">
          💼 What We Do?
        </h3>
        <p className="text-lg text-gray-700 mb-12">Our Core Expertise</p>

        {/* Expertise Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {expertise.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.15, duration: 0.8 }}
              className="p-8 bg-white rounded-2xl shadow-lg hover:shadow-2xl border border-[#E5E5E5] hover:border-[#6F2DA8] transition-all duration-500"
            >
              <div
                className="text-5xl mb-3"
                style={{ color: index % 2 === 0 ? "#0D98BA" : "#6F2DA8" }}
              >
                {item.icon}
              </div>
              <h4
                className="text-xl font-bold mb-3"
                style={{ color: index % 2 === 0 ? "#0D98BA" : "#6F2DA8" }}
              >
                {item.title}
              </h4>
              <p className="text-gray-600 leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Why Choose Us */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="mt-20 text-center"
      >
        <h3 className="text-3xl md:text-4xl font-bold text-[#6F2DA8] mb-8">
          🌟 Why Choose AppDost?
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto text-left">
          {whyChoose.map((point, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1, duration: 0.8 }}
              className="bg-white/60 backdrop-blur-lg border border-[#E2E2E2] hover:border-[#00CCFF] rounded-xl p-5 shadow-md hover:shadow-lg transition-all duration-400"
            >
              <p className="text-gray-700 font-medium leading-relaxed">
                {point}
              </p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default About;
