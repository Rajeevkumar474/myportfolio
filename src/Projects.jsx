import React from "react";

function Projects() {
  return (
    <section
      id="projects"
      className="py-24 bg-white"
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* ================= HEADING ================= */}
        <div className="text-center mb-14">

          <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
            My Projects
          </h2>

          <div className="w-16 h-1 bg-blue-600 mx-auto mt-4 rounded-full"></div>

          <p className="text-gray-500 text-lg mt-5">
            Some of the projects I have built using modern technologies.
          </p>

        </div>

        {/* ================= PROJECT CARDS ================= */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {/* ================= PROJECT 1 ================= */}
          <div
            className="
              bg-white
              border
              border-gray-200
              rounded-2xl
              overflow-hidden
              shadow-sm
              transition-all
              duration-300
              hover:-translate-y-2
              hover:shadow-2xl
              hover:border-blue-200
            "
          >

            {/* Project Image */}
            <div className="h-52 bg-gradient-to-br from-blue-600 to-indigo-700 flex items-center justify-center">

              <div className="text-center text-white">
                <div className="text-5xl mb-3">
                  📚
                </div>

                <h3 className="text-xl font-bold">
                  Library Management
                </h3>
              </div>

            </div>

            {/* Content */}
            <div className="p-7">

              <h3 className="text-2xl font-bold text-gray-900">
                Library Management System
              </h3>

              <p className="text-gray-500 leading-7 mt-4">
                A full-stack library management application for managing
                students, books, authentication and issue-return
                functionality.
              </p>

              {/* Technologies */}
              <div className="flex flex-wrap gap-2 mt-5">

                <span className="project-tag">
                  React
                </span>

                <span className="project-tag">
                  Node.js
                </span>

                <span className="project-tag">
                  Express
                </span>

                <span className="project-tag">
                  MongoDB
                </span>

              </div>

              {/* Buttons */}
              <div className="flex gap-3 mt-7">

                <a
                  href="#"
                  className="
                    flex-1
                    text-center
                    bg-blue-600
                    text-white
                    py-3
                    rounded-lg
                    font-semibold
                    transition-all
                    duration-300
                    hover:bg-blue-700
                    hover:-translate-y-1
                  "
                >
                  Live Demo
                </a>

                <a
                  href="https://github.com/"
                  target="_blank"
                  rel="noreferrer"
                  className="
                    flex-1
                    text-center
                    bg-gray-100
                    text-gray-700
                    py-3
                    rounded-lg
                    font-semibold
                    transition-all
                    duration-300
                    hover:bg-gray-900
                    hover:text-white
                    hover:-translate-y-1
                  "
                >
                  GitHub
                </a>

              </div>

            </div>

          </div>

          {/* ================= PROJECT 2 ================= */}
          <div
            className="
              bg-white
              border
              border-gray-200
              rounded-2xl
              overflow-hidden
              shadow-sm
              transition-all
              duration-300
              hover:-translate-y-2
              hover:shadow-2xl
              hover:border-blue-200
            "
          >

            {/* Project Image */}
            <div className="h-52 bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center">

              <div className="text-center text-white">

                <div className="text-5xl mb-3">
                  📖
                </div>

                <h3 className="text-xl font-bold">
                  Book Store
                </h3>

              </div>

            </div>

            {/* Content */}
            <div className="p-7">

              <h3 className="text-2xl font-bold text-gray-900">
                Book Store
              </h3>

              <p className="text-gray-500 leading-7 mt-4">
                A responsive book store application with dynamic book
                data, categories, reusable components and modern user
                interface.
              </p>

              {/* Technologies */}
              <div className="flex flex-wrap gap-2 mt-5">

                <span className="project-tag">
                  React
                </span>

                <span className="project-tag">
                  JavaScript
                </span>

                <span className="project-tag">
                  Tailwind CSS
                </span>

                <span className="project-tag">
                  JSON
                </span>

              </div>

              {/* Buttons */}
              <div className="flex gap-3 mt-7">

                <a
                  href="#"
                  className="
                    flex-1
                    text-center
                    bg-blue-600
                    text-white
                    py-3
                    rounded-lg
                    font-semibold
                    transition-all
                    duration-300
                    hover:bg-blue-700
                    hover:-translate-y-1
                  "
                >
                  Live Demo
                </a>

                <a
                  href="https://github.com/"
                  target="_blank"
                  rel="noreferrer"
                  className="
                    flex-1
                    text-center
                    bg-gray-100
                    text-gray-700
                    py-3
                    rounded-lg
                    font-semibold
                    transition-all
                    duration-300
                    hover:bg-gray-900
                    hover:text-white
                    hover:-translate-y-1
                  "
                >
                  GitHub
                </a>

              </div>

            </div>

          </div>

          {/* ================= PROJECT 3 ================= */}
          <div
            className="
              bg-white
              border
              border-gray-200
              rounded-2xl
              overflow-hidden
              shadow-sm
              transition-all
              duration-300
              hover:-translate-y-2
              hover:shadow-2xl
              hover:border-blue-200
            "
          >

            {/* Project Image */}
            <div className="h-52 bg-gradient-to-br from-green-600 to-teal-600 flex items-center justify-center">

              <div className="text-center text-white">

                <div className="text-5xl mb-3">
                  🏥
                </div>

                <h3 className="text-xl font-bold">
                  Hospital Management
                </h3>

              </div>

            </div>

            {/* Content */}
            <div className="p-7">

              <h3 className="text-2xl font-bold text-gray-900">
                Hospital Management System
              </h3>

              <p className="text-gray-500 leading-7 mt-4">
                A management application designed to manage doctors,
                patients and hospital-related information through a
                user-friendly interface.
              </p>

              {/* Technologies */}
              <div className="flex flex-wrap gap-2 mt-5">

                <span className="project-tag">
                  React
                </span>

                <span className="project-tag">
                  Node.js
                </span>

                <span className="project-tag">
                  Express
                </span>

                <span className="project-tag">
                  MongoDB
                </span>

              </div>

              {/* Buttons */}
              <div className="flex gap-3 mt-7">

                <a
                  href="#"
                  className="
                    flex-1
                    text-center
                    bg-blue-600
                    text-white
                    py-3
                    rounded-lg
                    font-semibold
                    transition-all
                    duration-300
                    hover:bg-blue-700
                    hover:-translate-y-1
                  "
                >
                  Live Demo
                </a>

                <a
                  href="https://github.com/"
                  target="_blank"
                  rel="noreferrer"
                  className="
                    flex-1
                    text-center
                    bg-gray-100
                    text-gray-700
                    py-3
                    rounded-lg
                    font-semibold
                    transition-all
                    duration-300
                    hover:bg-gray-900
                    hover:text-white
                    hover:-translate-y-1
                  "
                >
                  GitHub
                </a>

              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Projects;