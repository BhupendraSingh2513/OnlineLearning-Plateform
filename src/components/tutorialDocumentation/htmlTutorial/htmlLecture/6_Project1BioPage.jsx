import React from "react";

const PersonalBioPage = () => {
  return (
    <div className="min-h-screen w-full bg-[#f5f7fa] text-[#222] py-10 px-4 sm:px-8">
      {/* Full width container */}
      <div className="w-full bg-white shadow-lg rounded-none sm:rounded-none p-8 sm:p-10 border-t-4 border-[#1a5276]">
        {/* Header Section */}
        <div className="text-center mb-10">
          <img
            src="https://via.placeholder.com/180"
            alt="Profile"
            className="mx-auto rounded-full shadow-md border-4 border-[#1a5276] mb-4"
          />
          <h1 className="text-4xl sm:text-5xl font-bold text-[#1a5276]">
            Bhupendra Singh
          </h1>
          <p className="text-gray-600 text-lg mt-2">
            💻 Web Developer | Tech Enthusiast | Learner
          </p>
        </div>

        <hr className="border-gray-300 my-8" />

        {/* About Me */}
        <section className="mb-10">
          <h2 className="text-3xl font-semibold text-[#0d47a1] mb-3">
            🔹 About Me
          </h2>
          <p className="text-lg mb-4 leading-relaxed">
            Hello! I'm <strong className="text-blue-600">Bhupendra Singh</strong>, a passionate web developer
            focused on creating beautiful, functional, and responsive web
            applications using modern technologies like{" "}
            <strong className="text-blue-600">React</strong> and{" "}
            <strong className="text-blue-600">Tailwind CSS</strong>.
          </p>
          <p className="text-lg mb-4 leading-relaxed">
            I love exploring new technologies, working on innovative projects,
            and continuously improving my coding skills. When I’m not coding, I
            enjoy reading about AI, design, and open-source contributions.
          </p>
        </section>

        <hr className="border-gray-300 my-8" />

        {/* Skills */}
        <section className="mb-10">
          <h2 className="text-3xl font-semibold text-[#0d47a1] mb-3">
            🔹 Skills
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 text-lg">
            <div className="bg-[#f5f7fa] p-4 rounded-lg shadow-sm border border-gray-200">
              💻 HTML5, CSS3, JavaScript (ES6+)
            </div>
            <div className="bg-[#f5f7fa] p-4 rounded-lg shadow-sm border border-gray-200">
              ⚛️ React.js, Tailwind CSS, Bootstrap
            </div>
            <div className="bg-[#f5f7fa] p-4 rounded-lg shadow-sm border border-gray-200">
              🧠 Node.js (Basics), API Integration
            </div>
            <div className="bg-[#f5f7fa] p-4 rounded-lg shadow-sm border border-gray-200">
              🗃️ MySQL, Firebase
            </div>
            <div className="bg-[#f5f7fa] p-4 rounded-lg shadow-sm border border-gray-200">
              🎨 UI/UX Design Principles
            </div>
            <div className="bg-[#f5f7fa] p-4 rounded-lg shadow-sm border border-gray-200">
              🧩 Problem Solving & Debugging
            </div>
          </div>
        </section>

        <hr className="border-gray-300 my-8" />

        {/* Projects */}
        <section className="mb-10">
          <h2 className="text-3xl font-semibold text-[#0d47a1] mb-3">
            🔹 Projects & Interests
          </h2>
          <ul className="list-disc list-inside text-lg space-y-2">
            <li>
              📱 <strong>Smart Health Monitoring System (IoT + ML)</strong> —
              tracks and analyzes patient health data.
            </li>
            <li>
              📚 <strong>Library Management System</strong> — built using Python
              (Tkinter) and MySQL.
            </li>
            <li>
              🕒 <strong>Medicine Reminder App</strong> — a healthcare hackathon
              project for patient notifications.
            </li>
            <li>
              📝 <strong>Text to Handwriting Converter</strong> — converts typed
              text to handwritten style.
            </li>
          </ul>
        </section>

        <hr className="border-gray-300 my-8" />

        {/* Contact Section */}
        <section className="mb-10">
          <h2 className="text-3xl font-semibold text-[#0d47a1] mb-3">
            🔹 Contact Me
          </h2>
          <p className="text-lg mb-4">
            Feel free to reach out for collaboration, freelancing, or
            discussions. I’m always open to new opportunities!
          </p>
          <div className="text-lg space-y-2">
            <p>
              📧 <strong>Email:</strong>{" "}
              <a
                href="mailto:bhupendrasingh@email.com"
                className="text-blue-600 underline"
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
                className="text-blue-600 underline"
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
                className="text-blue-600 underline"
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
                className="text-blue-600 underline"
              >
                github.com/bhupendrasingh
              </a>
            </p>
          </div>
        </section>

        <hr className="border-gray-300 my-8" />

        {/* Footer */}
        <footer className="text-center text-gray-600 text-sm mt-10">
          <p>
            <strong className="text-blue-600">Designed & Developed by:</strong>{" "}
            Bhupendra Singh <br />
            <strong className="text-blue-600">© 2025 Personal Bio Page Project</strong>
          </p>
        </footer>
      </div>
    </div>
  );
};

export default PersonalBioPage;
