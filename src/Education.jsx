import React from "react";

function Education() {
  return (
    <section
      id="education"
      className="py-24 bg-gray-50"
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* Section Heading */}
        <div className="text-center mb-14">

          <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
            Education
          </h2>

          <div className="w-16 h-1 bg-blue-600 mx-auto mt-4 rounded-full"></div>

          <p className="text-gray-500 text-lg mt-5">
            My academic journey and educational background.
          </p>

        </div>

        {/* Education Cards */}
        <div className="max-w-5xl mx-auto space-y-8">

          {/* ================= BCA ================= */}
          <div
            className="
              bg-white
              border
              border-gray-200
              rounded-2xl
              p-8
              md:p-10
              shadow-sm
              transition-all
              duration-300
              hover:-translate-y-2
              hover:shadow-xl
              hover:border-blue-200
            "
          >

            {/* Date */}
            <span
              className="
                inline-block
                bg-blue-50
                text-blue-600
                px-4
                py-2
                rounded-full
                text-sm
                font-bold
              "
            >
              2023 - 2026
            </span>

            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mt-5">
              Bachelor of Computer Applications (BCA)
            </h3>

            <p className="text-lg font-semibold text-blue-600 mt-3">
              Allahabad State University, Prayagraj
            </p>

            <p className="text-gray-500 leading-7 mt-5">
              Currently pursuing Bachelor of Computer Applications with
              a focus on programming, web development, database management
              and software development.
            </p>

            {/* Subjects */}
            <div className="mt-7">

              <p className="text-sm font-bold text-gray-500 mb-4">
                KEY COURSEWORK & SKILLS
              </p>

              <div className="flex flex-wrap gap-3">

                <span className="skill">
                  Programming
                </span>

                <span className="skill">
                  Data Structures
                </span>

                <span className="skill">
                  DBMS
                </span>

                <span className="skill">
                  Web Development
                </span>

                <span className="skill">
                  Operating Systems
                </span>

                <span className="skill">
                  Computer Networks
                </span>

              </div>

            </div>

          </div>

          {/* ================= 10th & 12th ================= */}
          <div
            className="
              bg-white
              border
              border-gray-200
              rounded-2xl
              p-8
              md:p-10
              shadow-sm
              transition-all
              duration-300
              hover:-translate-y-2
              hover:shadow-xl
              hover:border-blue-200
            "
          >

            {/* Date */}
            <span
              className="
                inline-block
                bg-blue-50
                text-blue-600
                px-4
                py-2
                rounded-full
                text-sm
                font-bold
              "
            >
              2020 - 2022
            </span>

            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mt-5">
              Secondary & Higher Secondary Education
            </h3>

            <p className="text-lg font-semibold text-blue-600 mt-3">
              Class 10th & Class 12th
            </p>

            <p className="text-gray-500 leading-7 mt-5">
              Completed my secondary and higher secondary education
              between 2020 and 2022, building a strong academic foundation
              for my higher studies in computer applications.
            </p>

            {/* Education Tags */}
            <div className="mt-7">

              <p className="text-sm font-bold text-gray-500 mb-4">
                EDUCATION
              </p>

              <div className="flex flex-wrap gap-3">

                <span className="skill">
                  Class 10th
                </span>

                <span className="skill">
                  Class 12th
                </span>

                <span className="skill">
                  2020 - 2022
                </span>

              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Education;