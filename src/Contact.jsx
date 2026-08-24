import React from "react";

function Contact() {
  return (
    <section
      id="contact"
      className="py-24 bg-gray-50"
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-14">

          <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
            Contact Me
          </h2>

          <div className="w-16 h-1 bg-blue-600 mx-auto mt-4 rounded-full"></div>

          <p className="text-gray-500 text-lg mt-5">
            Feel free to contact me for any opportunity or project.
          </p>

        </div>

        <div className="grid md:grid-cols-2 gap-10 max-w-5xl mx-auto">

          {/* Contact Information */}
          <div className="bg-white rounded-2xl border border-gray-200 p-8 shadow-sm">

            <h3 className="text-2xl font-bold text-gray-900 mb-8">
              Get In Touch
            </h3>

            {/* Phone */}
            <a
              href="tel:6306931034"
              className="flex items-center gap-5 p-4 rounded-xl hover:bg-blue-50 transition-all duration-300"
            >
              <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center text-xl">
                📞
              </div>

              <div>
                <p className="text-sm text-gray-500">
                  Phone
                </p>

                <p className="font-semibold text-gray-900">
                  +91 6306931034
                </p>
              </div>
            </a>

            {/* Email */}
            <a
              href="mailto:rajeevkumar1234ya@mail.com"
              className="flex items-center gap-5 p-4 mt-4 rounded-xl hover:bg-blue-50 transition-all duration-300"
            >
              <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center text-xl">
                ✉️
              </div>

              <div>
                <p className="text-sm text-gray-500">
                  Email
                </p>

                <p className="font-semibold text-gray-900">
                  rajeevkumar1234ya@mail.com
                </p>
              </div>
            </a>

            {/* Availability */}
            <div className="mt-8 p-5 bg-blue-50 rounded-xl">
              <p className="text-blue-700 font-semibold">
                💼 Available for opportunities
              </p>

              <p className="text-gray-600 mt-2">
                I'm open to internships, freelance work and full-time
                opportunities.
              </p>
            </div>

          </div>

          {/* Contact Form */}
          <div className="bg-white rounded-2xl border border-gray-200 p-8 shadow-sm">

            <h3 className="text-2xl font-bold text-gray-900 mb-8">
              Send Me a Message
            </h3>

            <form className="space-y-5">

              {/* Name */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Your Name
                </label>

                <input
                  type="text"
                  placeholder="Enter your name"
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Your Email
                </label>

                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              {/* Message */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Message
                </label>

                <textarea
                  rows="5"
                  placeholder="Write your message..."
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl outline-none resize-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                ></textarea>
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="
                  w-full
                  bg-blue-600
                  text-white
                  py-4
                  rounded-xl
                  font-semibold
                  transition-all
                  duration-300
                  hover:bg-blue-700
                  hover:-translate-y-1
                  hover:shadow-lg
                "
              >
                Send Message
              </button>

            </form>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Contact;