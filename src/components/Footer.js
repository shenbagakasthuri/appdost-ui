import React from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin } from "lucide-react";
import logo from "../assets/logo.png"; // add your logo in /src/assets/

const Footer = () => {
  return (
    <footer className="relative bg-gradient-to-b from-[#1A1F3B] via-[#202B4A] to-[#263559] text-white pt-20 pb-8 px-6 md:px-16 overflow-hidden">
      {/* Animated gradient overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,#6F2DA8_0%,transparent_50%),radial-gradient(circle_at_bottom_right,#00CCFF_0%,transparent_50%)] opacity-10"></div>

      <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        {/* ---------- COMPANY INFO ---------- */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center gap-3 mb-4">
            <img
              src={logo}
              alt="Logo"
              className="w-14 h-auto object-contain shadow-sm border border-[#00CCFF]/30 "
            />
            <div>
              <h3 className="text-2xl font-bold text-[#00CCFF] tracking-wide">
                AppDost
              </h3>
              <p className="text-sm text-gray-300">Complete IT Solution</p>
            </div>
          </div>
          <p className="text-sm text-gray-300 leading-relaxed mb-5">
            Delivering innovative IT solutions since 2025. We transform ideas
            into powerful digital experiences with cutting-edge technology and
            expert craftsmanship.
          </p>

          <div className="flex gap-6 text-center text-[#00CCFF] font-semibold">
            <div className="bg-[#2E3A5E]/60 rounded-lg px-3 py-2 shadow-inner border border-[#00CCFF]/30">
              <p className="text-xl font-bold text-[#00CCFF]">10+</p>
              <p className="text-xs text-gray-300">Web Projects</p>
            </div>
            <div className="bg-[#2E3A5E]/60 rounded-lg px-3 py-2 shadow-inner border border-[#00CCFF]/30">
              <p className="text-xl font-bold text-[#00CCFF]">4+</p>
              <p className="text-xs text-gray-300">Android Apps</p>
            </div>
            <div className="bg-[#2E3A5E]/60 rounded-lg px-3 py-2 shadow-inner border border-[#00CCFF]/30">
              <p className="text-xl font-bold text-[#00CCFF]">1</p>
              <p className="text-xs text-gray-300">CRM System</p>
            </div>
          </div>
        </motion.div>

        {/* ---------- QUICK LINKS ---------- */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.8 }}
        >
          <h4 className="text-lg font-semibold text-[#6F2DA8] mb-4 uppercase tracking-wide">
            Quick Links
          </h4>
          <ul className="space-y-2 text-sm text-gray-300">
            {["Home", "Services", "Careers", "Blog", "Contact"].map((item) => (
              <li
                key={item}
                className="hover:text-[#00CCFF] transition-all duration-300 cursor-pointer hover:translate-x-1"
              >
                → {item}
              </li>
            ))}
          </ul>
        </motion.div>

        {/* ---------- OUR SERVICES ---------- */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
        >
          <h4 className="text-lg font-semibold text-[#6F2DA8] mb-4 uppercase tracking-wide">
            Our Services
          </h4>
          <ul className="space-y-2 text-sm text-gray-300">
            {[
              "Android App Development",
              "Web Development",
              "UI/UX Design",
              "CRM Software",
              "Cloud Solutions",
              "Cybersecurity",
            ].map((service) => (
              <li
                key={service}
                className="hover:text-[#00CCFF] transition-all duration-300 cursor-pointer hover:translate-x-1"
              >
                → {service}
              </li>
            ))}
          </ul>
        </motion.div>

        {/* ---------- CONTACT INFO ---------- */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          <h4 className="text-lg font-semibold text-[#6F2DA8] mb-4 uppercase tracking-wide">
            Contact Info
          </h4>
          <ul className="space-y-3 text-sm text-gray-300">
            <li className="flex items-center gap-2">
              <Mail size={16} className="text-[#00CCFF]" />
              contact@appdost.in
            </li>
            <li className="flex items-center gap-2">
              <Phone size={16} className="text-[#00CCFF]" />
              +91 76350 75422 / +91 11 6929 0750
            </li>
            <li className="flex items-start gap-2">
              <MapPin size={16} className="text-[#00CCFF] mt-1" />
              <span>
                Mon - Sat: 9:00 AM - 6:00 PM IST <br />
                <span className="text-gray-400 text-xs">
                  3 Offices: Banka (HQ), Motihari, Patna
                </span>
              </span>
            </li>
          </ul>
        </motion.div>
      </div>

      {/* ---------- BOTTOM COPYRIGHT BAR ---------- */}
      
<div className="relative border-t border-white/10 pt-6 text-center text-gray-400 text-sm">
  <p>
    © 2025{" "}
    <span className="text-[#00CCFF] font-semibold">AppDost</span> — Complete IT Solution. All rights reserved.
  </p>
  <div className="flex justify-center gap-3 mt-2 text-xs text-gray-400">
    <a
      href="/privacy-policy"
      className="hover:text-[#00CCFF] transition-all duration-300"
    >
      Privacy Policy
    </a>
    <span>•</span>
    <a
      href="/terms-of-service"
      className="hover:text-[#00CCFF] transition-all duration-300"
    >
      Terms of Service
    </a>
    <span>•</span>
    <a
      href="/sitemap"
      className="hover:text-[#00CCFF] transition-all duration-300"
    >
      Sitemap
    </a>
  </div>
</div>

    </footer>
  );
};

export default Footer;
