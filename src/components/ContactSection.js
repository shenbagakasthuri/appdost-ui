import React from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Globe } from "lucide-react";

const ContactSection = () => {
  return (
    <section className="relative bg-gradient-to-br from-[#EAF4FF] via-[#F3EDFF] to-[#EAF9FF] text-gray-800 py-20 px-6 md:px-16 overflow-hidden">
      {/* Animated soft background lights */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,#6F2DA8_0%,transparent_60%),radial-gradient(circle_at_bottom_right,#00CCFF_0%,transparent_60%)] opacity-10 pointer-events-none"></div>

      <div className="relative max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
        {/* ---------- LEFT SIDE: Work Culture & Values ---------- */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="bg-white/60 backdrop-blur-xl border border-[#CFC9FF]/50 rounded-2xl shadow-lg p-8 md:p-10"
        >
          <h2 className="text-3xl font-bold text-[#6F2DA8] mb-6 flex items-center gap-2">
            👥 Work Culture & Values
          </h2>

          <p className="text-gray-700 leading-relaxed mb-5">
            At <span className="text-[#6F2DA8] font-semibold">AppDost</span>, we believe in:
          </p>

          <ul className="space-y-3 text-gray-700 font-medium">
            <li className="flex items-center gap-2">
              🎯 <span>Innovation First – Encouraging creative problem-solving</span>
            </li>
            <li className="flex items-center gap-2">
              🤝 <span>Collaborative Environment – Cross-functional teamwork</span>
            </li>
            <li className="flex items-center gap-2">
              📚 <span>Continuous Learning – Regular training & workshops</span>
            </li>
            <li className="flex items-center gap-2">
              🌱 <span>Growth Mindset – Diverse projects & new technologies</span>
            </li>
            <li className="flex items-center gap-2">
              ⚖️ <span>Work-Life Balance – Flexible arrangements</span>
            </li>
            <li className="flex items-center gap-2">
              🏆 <span>Recognition & Rewards – Celebrating achievements</span>
            </li>
          </ul>

          <motion.div
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.3 }}
            className="mt-8"
          >
            <button className="bg-gradient-to-r from-[#6F2DA8] to-[#00CCFF] text-white px-6 py-3 rounded-lg font-semibold shadow-md hover:shadow-xl transition-all">
              Join Our Team
            </button>
          </motion.div>
        </motion.div>

        {/* ---------- RIGHT SIDE: Get In Touch ---------- */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="bg-white/60 backdrop-blur-xl border border-[#CFC9FF]/50 rounded-2xl shadow-lg p-8 md:p-10"
        >
          <h2 className="text-3xl font-bold text-[#00CCFF] mb-6 flex items-center gap-2">
            📞 Get In Touch
          </h2>

          <div className="space-y-5 text-gray-700 text-sm md:text-base">
            <div className="flex items-center gap-3">
              <Globe className="text-[#6F2DA8]" size={20} />
              <span>
                <strong>Website:</strong> www.appdost.in
              </span>
            </div>

            <div className="flex items-center gap-3">
              <Mail className="text-[#6F2DA8]" size={20} />
              <span>
                <strong>Email:</strong> contact@appdost.in
                <br />
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; hr@appdost.in
              </span>
            </div>

            <div className="flex items-center gap-3">
              <MapPin className="text-[#6F2DA8]" size={20} />
              <span>
                <strong>Locations:</strong> HQ - Patna, Motihari, Banka
              </span>
            </div>

            <div className="flex items-center gap-3">
              <Phone className="text-[#6F2DA8]" size={20} />
              <span>
                <strong>Phone:</strong> +91 76350 75422 <br />
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; +91 11 6929 0750
              </span>
            </div>
          </div>

          <motion.div
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.3 }}
            className="mt-8 flex flex-col sm:flex-row gap-4"
          >
            <button className="w-full sm:w-auto bg-gradient-to-r from-[#6F2DA8] to-[#00CCFF] text-white px-6 py-3 rounded-lg font-semibold shadow-md hover:shadow-xl transition-all">
              Start Your Project
            </button>
            <button className="w-full sm:w-auto bg-transparent border-2 border-[#6F2DA8] text-[#6F2DA8] px-6 py-3 rounded-lg font-semibold hover:bg-[#6F2DA8] hover:text-white transition-all">
              Get Free Consultation
            </button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactSection;
