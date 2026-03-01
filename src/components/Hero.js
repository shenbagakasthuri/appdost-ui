import React, { useEffect, useState } from "react";
import hero1 from "../assets/hero1.jpg";
import hero2 from "../assets/hero2.jpg";
import hero3 from "../assets/hero3.jpg";

const Hero = () => {
  const images = [hero1, hero2, hero3];
  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <section
      id="home"
      className="relative flex items-center justify-center min-h-screen text-white overflow-hidden pt-24 md:pt-28"
    >
      {/* Background Slideshow */}
      {images.map((img, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-[1500ms] ${
            index === currentImage ? "opacity-100" : "opacity-0"
          }`}
          style={{
            backgroundImage: `linear-gradient(rgba(46, 88, 203, 0.65), rgba(176, 132, 233, 0.65)), url(${img})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        ></div>
      ))}

      {/* Hero Content */}
      <div className="relative z-10 text-center px-6 md:px-12 max-w-4xl mx-auto animate-fadeInUp">
        <div className="text-6xl mb-3 drop-shadow-xl">🚀</div>

        <h3
  className="text-lg md:text-xl font-semibold text-[#8966B6] mb-2 relative inline-block overflow-hidden animate-glow"
>
  <span className="relative z-10">Complete IT Solution Provider Since 2025</span>
  <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/50 to-transparent animate-shine"></span>
</h3>

        <h1 className="text-4xl md:text-6xl font-extrabold mt-4 mb-6 drop-shadow-2xl">
          <span className="text-[#E8F1FF]">Transform Your Ideas Into</span>{" "}
          <span className="text-[#7FA9FF]">Digital Reality</span>
        </h1>

        <p className="text-[#F2F4FF] text-lg md:text-xl leading-relaxed mb-8 font-medium drop-shadow-md">
          Your trusted partner for comprehensive IT solutions. From mobile apps
          to enterprise software, we bring innovation and excellence to every
          project with our expert team of developers.
        </p>

        {/* Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          <button className="px-8 py-3 bg-[#7FA9FF] hover:bg-[#8966B6] text-white font-semibold rounded-lg shadow-lg transition duration-300">
            Explore Our Services
          </button>
          <button className="px-8 py-3 border-2 border-white rounded-lg font-semibold hover:bg-white hover:text-[#6278B6] transition duration-300">
            Get Free Consultation
          </button>
        </div>

        {/* Animated Feature Cards */}
        <div className="flex flex-wrap justify-center gap-6">
          {[
            "💙 100% Client Satisfaction",
            "💜 Secure & Scalable",
            "💙 24/7 Support",
          ].map((text, index) => (
            <div
              key={index}
              className={`rounded-xl px-6 py-3 font-semibold shadow-md transform transition duration-500 hover:scale-105 animate-fadeInCard
              ${
                index === 1
                  ? "bg-[#8966B6]/90 text-white hover:bg-[#8966B6]"
                  : "bg-[#6FAED6]/90 text-white hover:bg-[#6FAED6]"
              }`}
              style={{ animationDelay: `${index * 0.4}s` }}
            >
              {text}
            </div>
          ))}
        </div>
      </div>

      {/* Soft Fade Bottom */}
      <div className="absolute bottom-0 w-full h-20 bg-gradient-to-t from-white to-transparent"></div>
    </section>
  );
};

export default Hero;
