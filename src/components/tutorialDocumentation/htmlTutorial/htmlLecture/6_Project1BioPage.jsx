import React, { useContext } from "react";
import { ThemeContext } from "../../../../contexts/ThemeContext";

const PersonalBioPage = () => {
  const { darkMode } = useContext(ThemeContext);

  return (
    <div
      className={`min-h-screen w-full py-10 px-4 sm:px-8 transition-all duration-300 
      ${darkMode ? "bg-[#0f172a] text-gray-200" : "bg-[#f5f7fa] text-[#222]"}`}
    >
      {/* Full width container */}
      <div
        className={`w-full shadow-lg rounded-none sm:rounded-none p-8 sm:p-10 border-t-4 transition-all duration-300 
        ${darkMode ? "bg-[#1e293b] border-[#38bdf8]" : "bg-white border-[#1a5276]"}`}
      >
        {/* Header Section */}
        <div className="text-center mb-10">
          <img
            src="https://via.placeholder.com/180"
            alt="Profile"
            className={`mx-auto rounded-full shadow-md border-4 
            ${darkMode ? "border-[#38bdf8]" : "border-[#1a5276]"} mb-4`}
          />
          <h1
            className={`text-4xl sm:text-5xl font-bold 
            ${darkMode ? "text-[#38bdf8]" : "text-[#1a5276]"}`}
          >
            Bhupendra Singh
          </h1>
          <p className="text-lg mt-2 text-gray-500">
            💻 Web Developer | Tech Enthusiast | Learner
          </p>
        </div>

        <hr className="border-gray-500 my-8" />

        {/* About Me */}
        <section className="mb-10">
          <h2
            className={`text-3xl font-semibold mb-3 
            ${darkMode ? "text-blue-300" : "text-[#0d47a1]"}`}
          >
            🔹 About Me
          </h2>
          <p className="text-lg mb-4 leading-relaxed">
            Hello! I'm{" "}
            <strong className={`${darkMode ? "text-blue-300" : "text-blue-600"}`}>
              Bhupendra Singh
            </strong>
            , a passionate web developer focused on creating beautiful and
            functional web applications using{" "}
            <strong className={`${darkMode ? "text-blue-300" : "text-blue-600"}`}>
              React
            </strong>{" "}
            and{" "}
            <strong className={`${darkMode ? "text-blue-300" : "text-blue-600"}`}>
              Tailwind CSS
            </strong>
            .
          </p>

          <p className="text-lg mb-4 leading-relaxed">
            I love exploring new technologies, building projects, and improving
            my skills. Outside of coding, I enjoy reading about AI, design, and
            open-source.
          </p>
        </section>

        <hr className="border-gray-500 my-8" />

        {/* Skills */}
        <section className="mb-10">
          <h2
            className={`text-3xl font-semibold mb-3 
            ${darkMode ? "text-blue-300" : "text-[#0d47a1]"}`}
          >
            🔹 Skills
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 text-lg">
            {[
              "💻 HTML5, CSS3, JavaScript (ES6+)",
              "⚛️ React.js, Tailwind CSS, Bootstrap",
              "🧠 Node.js (Basics), API Integration",
              "🗃️ MySQL, Firebase",
              "🎨 UI/UX Design Principles",
              "🧩 Problem Solving & Debugging",
            ].map((skill, i) => (
              <div
                key={i}
                className={`p-4 rounded-lg shadow-sm border transition-all duration-300 
                ${
                  darkMode
                    ? "bg-[#0f172a] border-gray-600"
                    : "bg-[#f5f7fa] border-gray-200"
                }`}
              >
                {skill}
              </div>
            ))}
          </div>
        </section>

        <hr className="border-gray-500 my-8" />

        {/* Projects */}
        <section className="mb-10">
          <h2
            className={`text-3xl font-semibold mb-3 
            ${darkMode ? "text-blue-300" : "text-[#0d47a1]"}`}
          >
            🔹 Projects & Interests
          </h2>

          <ul className="list-disc list-inside text-lg space-y-2">
            <li>
              📱 <strong>Smart Health Monitoring System (IoT + ML)</strong>
            </li>
            <li>
              📚 <strong>Library Management System (Python + MySQL)</strong>
            </li>
            <li>
              🕒 <strong>Medicine Reminder App</strong> — healthcare hackathon project
            </li>
            <li>
              📝 <strong>Text to Handwriting Converter</strong>
            </li>
          </ul>
        </section>

        <hr className="border-gray-500 my-8" />

        {/* Contact */}
        <section className="mb-10">
          <h2
            className={`text-3xl font-semibold mb-3 
            ${darkMode ? "text-blue-300" : "text-[#0d47a1]"}`}
          >
            🔹 Contact Me
          </h2>

          <p className="text-lg mb-4">
            Feel free to reach out for collaborations, freelancing, or tech
            discussions!
          </p>

          <div className="text-lg space-y-2">
            <p>
              📧 <strong>Email:</strong>{" "}
              <a
                href="mailto:bhupendrasingh@email.com"
                className={`${darkMode ? "text-blue-300" : "text-blue-600"} underline`}
              >
                bhupendrasingh@email.com
              </a>
            </p>
            <p>
              🌐 <strong>Portfolio:</strong>{" "}
              <a
                href="https://your-portfolio-link.com"
                target="_blank"
                rel="noopener noreferrer"
                className={`${darkMode ? "text-blue-300" : "text-blue-600"} underline`}
              >
                your-portfolio-link.com
              </a>
            </p>
            <p>
              💼 <strong>LinkedIn:</strong>{" "}
              <a
                href="https://linkedin.com/in/bhupendrasingh"
                target="_blank"
                rel="noopener noreferrer"
                className={`${darkMode ? "text-blue-300" : "text-blue-600"} underline`}
              >
                linkedin.com/in/bhupendrasingh
              </a>
            </p>
            <p>
              🐙 <strong>GitHub:</strong>{" "}
              <a
                href="https://github.com/bhupendrasingh"
                target="_blank"
                rel="noopener noreferrer"
                className={`${darkMode ? "text-blue-300" : "text-blue-600"} underline`}
              >
                github.com/bhupendrasingh
              </a>
            </p>
          </div>
        </section>

        <hr className="border-gray-500 my-8" />

        {/* Footer */}
        <footer className="text-center text-gray-400 text-sm mt-10">
          <p>
            <strong className={`${darkMode ? "text-blue-300" : "text-blue-600"}`}>
              Designed & Developed by:
            </strong>{" "}
            Bhupendra Singh
            <br />
            <strong className={`${darkMode ? "text-blue-300" : "text-blue-600"}`}>
              © 2025 Personal Bio Page Project
            </strong>
          </p>
        </footer>
      </div>
    </div>
  );
};

export default PersonalBioPage;
