import React from "react";

function Skills() {
  return (
    <section
      id="skills"
      className="py-24 bg-white"
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* Section Heading */}
        <div className="text-center mb-14">

          <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
            My Skills
          </h2>

          <div className="w-16 h-1 bg-blue-600 mx-auto mt-4 rounded-full"></div>

          <p className="text-gray-500 text-lg mt-5">
            Technologies and tools I use to build web applications.
          </p>

        </div>

        {/* Skills Cards */}
        <div className="grid md:grid-cols-3 gap-8">

          {/* Frontend */}
          <div
            className="
              bg-white
              border
              border-gray-200
              rounded-2xl
              p-8
              shadow-sm
              transition-all
              duration-300
              hover:-translate-y-2
              hover:shadow-xl
              hover:border-blue-200
            "
          >

            <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center text-2xl mb-6">
              💻
            </div>

            <h3 className="text-2xl font-bold text-gray-900">
              Frontend
            </h3>

            <p className="text-gray-500 mt-3 mb-6">
              Technologies I use to create modern user interfaces.
            </p>

            <div className="flex flex-wrap gap-3">

              <span className="skill">
                HTML5
              </span>

              <span className="skill">
                CSS3
              </span>

              <span className="skill">
                JavaScript
              </span>

              <span className="skill">
                React.js
              </span>

              <span className="skill">
                Tailwind CSS
              </span>

              <span className="skill">
                Bootstrap
              </span>

            </div>

          </div>

          {/* Backend */}
          <div
            className="
              bg-white
              border
              border-gray-200
              rounded-2xl
              p-8
              shadow-sm
              transition-all
              duration-300
              hover:-translate-y-2
              hover:shadow-xl
              hover:border-blue-200
            "
          >

            <div className="w-14 h-14 bg-green-50 text-green-600 rounded-xl flex items-center justify-center text-2xl mb-6">
              ⚙️
            </div>

            <h3 className="text-2xl font-bold text-gray-900">
              Backend
            </h3>

            <p className="text-gray-500 mt-3 mb-6">
              Technologies I use for server-side development.
            </p>

            <div className="flex flex-wrap gap-3">

              <span className="skill">
                Node.js
              </span>

              <span className="skill">
                Express.js
              </span>

              <span className="skill">
                MongoDB
              </span>

              <span className="skill">
                Mongoose
              </span>

              <span className="skill">
                REST API
              </span>

              <span className="skill">
                JWT
              </span>

            </div>

          </div>

          {/* Tools */}
          <div
            className="
              bg-white
              border
              border-gray-200
              rounded-2xl
              p-8
              shadow-sm
              transition-all
              duration-300
              hover:-translate-y-2
              hover:shadow-xl
              hover:border-blue-200
            "
          >

            <div className="w-14 h-14 bg-purple-50 text-purple-600 rounded-xl flex items-center justify-center text-2xl mb-6">
              🛠️
            </div>

            <h3 className="text-2xl font-bold text-gray-900">
              Tools & Others
            </h3>

            <p className="text-gray-500 mt-3 mb-6">
              Tools that help me develop and manage projects.
            </p>

            <div className="flex flex-wrap gap-3">

              <span className="skill">
                Git
              </span>

              <span className="skill">
                GitHub
              </span>

              <span className="skill">
                VS Code
              </span>

              <span className="skill">
                Postman
              </span>

              <span className="skill">
                npm
              </span>

              <span className="skill">
                Vite
              </span>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Skills;