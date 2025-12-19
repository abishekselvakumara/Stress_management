import React from "react";
import Header from "./Header";
import HeroSection from "./HeroSection";
import Questions from "./Questions"; // 👈 Import Questions component
import ChatBot from "./ChatBot";

const Home = () => {
  return (
    <div className="min-h-screen flex flex-col font-[Poppins]">
      {/* 🌿 Header Section */}
      <Header />

      {/* 🌤 Hero Section */}
      <HeroSection />

      {/* 🧠 Questions Section */}
      <Questions />

      {/* 💬 Chatbot for user support */}
      <ChatBot />
    </div>
  );
};

export default Home;
