import React from "react";

function Home() {
  return (
    <section
      id="home"
      className="min-h-screen bg-white pt-20 flex items-center"
    >
      <div className="max-w-7xl mx-auto px-6 w-full">

        <div className="grid md:grid-cols-2 gap-12 items-center">

          {/* ================= LEFT SIDE ================= */}
          <div>

            {/* Welcome Badge */}
            <div className="inline-block mb-6">
              <span className="bg-blue-50 text-blue-600 px-4 py-2 rounded-full font-medium">
                Welcome to my portfolio
              </span>
            </div>

            {/* Heading */}
            <h1 className="text-5xl md:text-6xl font-extrabold leading-tight text-gray-900">
              Hi, I'm{" "}
              <span className="text-blue-600">
                Rajeev Kumar
              </span>
            </h1>

            {/* Profession */}
            <h2 className="text-2xl md:text-3xl font-semibold text-gray-700 mt-5">
              Full Stack Developer
            </h2>

            {/* Description */}
            <p className="text-lg text-gray-500 leading-8 mt-7 max-w-2xl">
              Passionate Full-Stack Developer with a strong problem-solving
              mindset. I focus on building responsive, scalable and
              user-friendly web applications using modern technologies.
            </p>

            {/* ================= BUTTONS ================= */}
            <div className="flex flex-wrap gap-4 mt-9">

              {/* Download Resume */}
              <a
                href="/resume.pdf"
                download
                className="
                  bg-blue-600
                  text-white
                  px-7
                  py-4
                  rounded-xl
                  font-semibold
                  shadow-lg
                  shadow-blue-200
                  transition-all
                  duration-300
                  hover:bg-blue-700
                  hover:-translate-y-1
                  hover:shadow-xl
                "
              >
                Download Resume
              </a>

              {/* View Projects */}
              <a
                href="#projects"
                className="
                  bg-gray-100
                  text-gray-700
                  px-7
                  py-4
                  rounded-xl
                  font-semibold
                  transition-all
                  duration-300
                  hover:bg-blue-600
                  hover:text-white
                  hover:-translate-y-1
                  hover:shadow-lg
                "
              >
                View Projects
              </a>

              {/* GitHub */}
              <a
                href="https://github.com/"
                target="_blank"
                rel="noreferrer"
                className="
                  bg-gray-100
                  text-gray-700
                  px-5
                  py-4
                  rounded-xl
                  font-semibold
                  transition-all
                  duration-300
                  hover:bg-gray-900
                  hover:text-white
                  hover:-translate-y-1
                  hover:shadow-lg
                "
              >
                GitHub
              </a>

              {/* LinkedIn */}
              <a
                href="https://www.linkedin.com/"
                target="_blank"
                rel="noreferrer"
                className="
                  bg-gray-100
                  text-gray-700
                  px-5
                  py-4
                  rounded-xl
                  font-semibold
                  transition-all
                  duration-300
                  hover:bg-blue-600
                  hover:text-white
                  hover:-translate-y-1
                  hover:shadow-lg
                "
              >
                LinkedIn
              </a>

            </div>
          </div>

          {/* ================= RIGHT SIDE ================= */}
          <div className="flex justify-center items-center">

            <div className="relative">

              {/* Background Glow */}
              <div
                className="
                  absolute
                  inset-0
                  bg-blue-200
                  rounded-full
                  blur-3xl
                  opacity-40
                "
              ></div>

              {/* Profile Image */}
              <img
                src="/profile.jpg"
                alt="Rajeev Kumar"
                className="
                  relative
                  w-72
                  h-72
                  md:w-80
                  md:h-80
                  object-cover
                  rounded-full
                  border-8
                  border-white
                  shadow-2xl
                  transition-all
                  duration-500
                  hover:scale-105
                "
              />

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Home;