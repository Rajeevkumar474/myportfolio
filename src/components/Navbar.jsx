import React from "react";

function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">

        {/* Logo */}
        <a
          href="#home"
          className="text-2xl font-bold text-blue-600"
        >
          Rajeev.
        </a>

        {/* Menu */}
        <div className="hidden md:flex items-center gap-8">

          <a href="#home" className="text-gray-700 hover:text-blue-600">
            Home
          </a>

          <a href="#about" className="text-gray-700 hover:text-blue-600">
            About
          </a>

          <a href="#skills" className="text-gray-700 hover:text-blue-600">
            Skills
          </a>

          <a href="#education" className="text-gray-700 hover:text-blue-600">
            Education
          </a>

          <a href="#projects" className="text-gray-700 hover:text-blue-600">
            Projects
          </a>

          <a href="#contact" className="text-gray-700 hover:text-blue-600">
            Contact
          </a>

        </div>

        {/* Button */}
        <a
          href="#contact"
          className="bg-blue-600 text-white px-5 py-3 rounded-lg hover:bg-blue-700 transition"
        >
          Let's Talk
        </a>

      </div>
    </nav>
  );
}

export default Navbar;