import React from "react";

function About() {
  return (
    <section
      id="about"
      className="py-24 bg-gray-50"
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* Section Heading */}
        <div className="text-center mb-14">

          <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
            About Me
          </h2>

          <div className="w-16 h-1 bg-blue-600 mx-auto mt-4 rounded-full"></div>

          <p className="text-gray-500 text-lg mt-5">
            Get to know more about my background, passion, and goals.
          </p>

        </div>

        {/* About Main Card */}
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-8 md:p-12">

          {/* Introduction */}
          <div className="max-w-5xl">

            <p className="text-lg md:text-xl text-gray-700 leading-8">
              I am a passionate{" "}
              <span className="font-bold text-gray-900">
                Full-Stack Web Developer
              </span>{" "}
              and BCA student focused on creating modern, responsive and
              scalable web applications.
            </p>

            <p className="text-lg md:text-xl text-gray-700 leading-8 mt-5">
              I work primarily with the{" "}
              <span className="font-bold text-blue-600">
                MERN Stack
              </span>{" "}
              including React.js, Node.js, Express.js and MongoDB. I enjoy
              solving problems and continuously learning new technologies.
            </p>

          </div>

          {/* Divider */}
          <div className="border-t border-gray-200 my-10"></div>

          {/* Two Cards */}
          <div className="grid md:grid-cols-2 gap-8">

            {/* Key Projects */}
            <div
              className="
                border
                border-gray-200
                rounded-2xl
                p-7
                transition-all
                duration-300
                hover:-translate-y-2
                hover:shadow-xl
                hover:border-blue-200
              "
            >

              <h3 className="text-xl font-bold text-gray-900 mb-5">
                🚀 Key Projects
              </h3>

              <ul className="space-y-4">

                <li className="text-gray-600 leading-7">
                  <span className="font-semibold text-gray-900">
                    Library Management System:
                  </span>{" "}
                  Full-stack application for managing books, students and
                  issue-return functionality.
                </li>

                <li className="text-gray-600 leading-7">
                  <span className="font-semibold text-gray-900">
                    Book Store:
                  </span>{" "}
                  Responsive React application for browsing and displaying
                  books dynamically.
                </li>

                <li className="text-gray-600 leading-7">
                  <span className="font-semibold text-gray-900">
                    Hospital Management:
                  </span>{" "}
                  Application for managing doctors, patients and hospital
                  related information.
                </li>

              </ul>

            </div>

            {/* My Focus */}
            <div
              className="
                border
                border-gray-200
                rounded-2xl
                p-7
                transition-all
                duration-300
                hover:-translate-y-2
                hover:shadow-xl
                hover:border-blue-200
              "
            >

              <h3 className="text-xl font-bold text-gray-900 mb-5">
                💻 My Focus
              </h3>

              <ul className="space-y-4">

                <li className="flex items-center gap-3 text-gray-600">
                  <span className="text-blue-600 font-bold">✓</span>
                  Building responsive websites
                </li>

                <li className="flex items-center gap-3 text-gray-600">
                  <span className="text-blue-600 font-bold">✓</span>
                  Developing REST APIs
                </li>

                <li className="flex items-center gap-3 text-gray-600">
                  <span className="text-blue-600 font-bold">✓</span>
                  Working with MongoDB databases
                </li>

                <li className="flex items-center gap-3 text-gray-600">
                  <span className="text-blue-600 font-bold">✓</span>
                  Learning advanced React
                </li>

                <li className="flex items-center gap-3 text-gray-600">
                  <span className="text-blue-600 font-bold">✓</span>
                  Writing clean and maintainable code
                </li>

              </ul>

            </div>

          </div>

          {/* Divider */}
          <div className="border-t border-gray-200 my-10"></div>

          {/* Bottom Text */}
          <p className="text-gray-600 text-lg leading-8">
            I combine technical knowledge with problem-solving skills to
            create clean, efficient and user-friendly digital solutions.
            My goal is to continuously improve my skills and become a
            professional Full-Stack Developer.
          </p>

        </div>

      </div>
    </section>
  );
}

export default About;