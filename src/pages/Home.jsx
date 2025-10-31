import React from "react";
import Hero from "../components/Hero";

const Home = () => {
  const stats = [
    { icon: "💻", number: "10+", label: "Web Projects", color: "#00CCFF" },
    { icon: "📱", number: "4+", label: "Android Apps", color: "#6F2DA8" },
    { icon: "🎯", number: "1", label: "CRM Project", color: "#0D98BA" },
    { icon: "🚀", number: "2025", label: "Founded Year", color: "#7FA9FF" },
  ];

  return (
    <>
      {/* Hero Section */}
      <Hero />

      {/* Stats Section */}
      <section
        id="stats"
        className="relative py-16 bg-gradient-to-r from-[#EAF9FF] via-[#F6EEFF] to-[#EAF9FF] text-center"
      >
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-[#0D98BA] mb-10">
            Our Achievements
          </h2>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 justify-center items-center">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="p-8 rounded-2xl shadow-md hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-500 animate-fadeInCard backdrop-blur-sm"
                style={{
                  backgroundColor: `${stat.color}15`, // light transparent color
                  border: `2px solid ${stat.color}`,
                  animationDelay: `${index * 0.4}s`,
                }}
              >
                <div
                  className="text-5xl mb-2 drop-shadow-md"
                  style={{ color: stat.color }}
                >
                  {stat.icon}
                </div>
                <h3
                  className="text-3xl font-extrabold"
                  style={{ color: stat.color }}
                >
                  {stat.number}
                </h3>
                <p className="text-gray-700 font-semibold mt-1">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;
