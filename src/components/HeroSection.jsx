import React from "react";
import "@fontsource/poppins"; // ✅ Import formal font
import greenRibbon from "../assets/greenribbon-Photoroom.png";

const HeroSection = () => {
  return (
    <section className="w-full min-h-[85vh] flex items-center justify-center bg-gradient-to-br from-emerald-50 to-teal-100 overflow-hidden font-[Poppins]">
      <style jsx="true">{`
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
        .animate-fade {
          animation: fadeIn 1s ease-out forwards;
        }
      `}</style>

      {/* Content container */}
      <div className="flex flex-col md:flex-row-reverse items-center justify-between px-6 md:px-12 lg:px-20 w-full gap-10 lg:gap-16 animate-fade">
        
        {/* Right: Illustration */}
        <div className="w-full md:w-1/2 flex justify-center py-6">
          <img
            src={greenRibbon}
            alt="Student Mental Health Logo"
            className="w-full h-auto max-w-xs md:max-w-sm lg:max-w-md mx-auto rounded-xl shadow-md hover:shadow-xl transition duration-500 ease-in-out"
          />
        </div>

        {/* Left: Text Content */}
        <div className="w-full md:w-1/2 text-center md:text-left px-2">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 leading-snug mb-4">
            Student Mental Health Care for Stress, Anxiety, and Depression
          </h1>

          <p className="text-base sm:text-lg text-gray-700 font-medium max-w-md mx-auto md:mx-0">
            Empowering students to overcome emotional challenges through care,
            connection, and digital support.
          </p>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
