import React from "react";
import "@fontsource/poppins";
import { useNavigate, Link } from "react-router-dom";

const Header = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    console.log("Logout clicked");
    // TODO: add Firebase signOut(auth) if needed
  };

  const goToChatroom = () => {
    navigate("/chatroom"); 
  };

  return (
    <header className="bg-gradient-to-r from-emerald-700 to-teal-700 text-white shadow-lg backdrop-blur-md sticky top-0 z-50 font-[Poppins]">
      <div className="container mx-auto flex items-center justify-between py-4 px-6">
        
        {/* LOGO */}
        <div className="flex items-center space-x-2">
          <h1 className="text-2xl font-extrabold tracking-wide drop-shadow-md">
            Student Support
          </h1>
        </div>

        {/* DESKTOP NAVIGATION */}
        <nav className="hidden md:flex items-center space-x-8">
          <Link
            to="/home"
            className="relative text-white/90 hover:text-white font-medium transition-all duration-300 hover:scale-105
            after:content-[''] after:absolute after:w-0 after:h-[2px] after:bg-white after:left-0 after:-bottom-1 
            hover:after:w-full after:transition-all after:duration-300"
          >
            Home
          </Link>
          <Link
            to="/dashboard"
            className="relative text-white/90 hover:text-white font-medium transition-all duration-300 hover:scale-105
            after:content-[''] after:absolute after:w-0 after:h-[2px] after:bg-white after:left-0 after:-bottom-1 
            hover:after:w-full after:transition-all after:duration-300"
          >
            Dashboard
          </Link>
          <Link
            to="/postedblogs"  
            className="relative text-white/90 hover:text-white font-medium transition-all duration-300 hover:scale-105
            after:content-[''] after:absolute after:w-0 after:h-[2px] after:bg-white after:left-0 after:-bottom-1 
            hover:after:w-full after:transition-all after:duration-300"
          >
            Blogs
          </Link>
          <Link
            to="/support"
            className="relative text-white/90 hover:text-white font-medium transition-all duration-300 hover:scale-105
            after:content-[''] after:absolute after:w-0 after:h-[2px] after:bg-white after:left-0 after:-bottom-1 
            hover:after:w-full after:transition-all after:duration-300"
          >
            Support
          </Link>
        </nav>

        {/* RIGHT SIDE BUTTONS */}
        <div className="flex items-center space-x-4">

          {/* CHATROOM BTN */}
          <button
            onClick={goToChatroom}
            className="bg-yellow-500 hover:bg-yellow-600 text-white font-medium py-2 px-5 rounded-lg shadow-md transition-all duration-300 hover:shadow-lg"
          >
            💬 Chatroom
          </button>

          {/* LOGOUT BTN */}
          <button
            onClick={handleLogout}
            className="bg-red-500 hover:bg-red-600 text-white font-medium py-2 px-5 rounded-lg shadow-md transition-all duration-300 hover:shadow-lg"
          >
            Logout
          </button>
        </div>
      </div>

      {/* MOBILE NAVIGATION */}
      <div className="md:hidden bg-emerald-700/90 py-3">
        <div className="flex justify-center space-x-6">
          <Link
            to="/home"
            className="text-white/90 hover:text-white font-medium text-sm transition-all duration-200"
          >
            Home
          </Link>
          <Link
            to="/dashboard"
            className="text-white/90 hover:text-white font-medium text-sm transition-all duration-200"
          >
            Dashboard
          </Link>
          <Link
            to="/postedblogs"  
            className="text-white/90 hover:text-white font-medium text-sm transition-all duration-200"
          >
            Blogs
          </Link>
          <Link
            to="/support"
            className="text-white/90 hover:text-white font-medium text-sm transition-all duration-200"
          >
            Support
          </Link>
          <button
            onClick={goToChatroom}
            className="text-yellow-300 hover:text-yellow-400 font-medium text-sm transition-all duration-200"
          >
            Chatroom
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;