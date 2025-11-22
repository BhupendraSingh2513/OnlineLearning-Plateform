import React, { useContext } from "react";
import { ThemeContext } from "../../../../contexts/ThemeContext";

const FinalProject = () => {
  const { darkMode } = useContext(ThemeContext);

  return (
    <div
      className={`min-h-screen w-full transition-all duration-300
      ${darkMode ? "bg-[#0f172a] text-gray-200" : "bg-[#eef2f7] text-[#222]"}`}
    >

      {/* ====================== HERO SECTION ====================== */}
      <section
        className={`w-full text-white py-20 px-6 transition-all duration-300
        ${darkMode
          ? "bg-gradient-to-r from-[#1e3a8a] via-[#0ea5e9] to-[#38bdf8]"
          : "bg-gradient-to-r from-[#0d47a1] via-[#1976d2] to-[#42a5f5]"}`}
      >
        <h1 className="text-4xl sm:text-6xl font-extrabold mb-4 text-center">
          🌟 Final CSS Mega Project
        </h1>
        <p className="text-center text-lg sm:text-xl opacity-90 mb-6">
          Complete Tutorial • Review • Modern Full-Width Portfolio
        </p>
        <div className="text-center">
          <button className="bg-white text-[#0d47a1] px-8 py-3 rounded-lg font-semibold shadow-lg hover:bg-blue-50 transition">
            Explore Project 🚀
          </button>
        </div>
      </section>

      {/* ====================== INTRO SECTION ====================== */}
      <section
        className={`w-full py-14 px-6 transition-all duration-300
        ${darkMode ? "bg-[#1e293b] text-gray-200" : "bg-white text-[#222]"}`}
      >
        <h2
          className={`text-3xl font-bold mb-6 text-center
          ${darkMode ? "text-blue-300" : "text-[#1a5276]"}`}
        >
          📘 What You’ll Build
        </h2>

        <p className="max-w-4xl mx-auto text-lg leading-relaxed text-center">
          This final project helps you apply **all CSS concepts** by building a  
          **real professional portfolio website**, including:
        </p>

        <ul className="max-w-3xl mx-auto mt-6 text-lg list-disc list-inside">
          <li>Typography & Google Fonts</li>
          <li>Color Schemes & Gradients</li>
          <li>Box Model & Spacing</li>
          <li>CSS Units (px, %, rem, vh)</li>
          <li>Flexbox & Grid Layouts</li>
          <li>Responsive Cards</li>
          <li>Specificity & Cascade Knowledge</li>
        </ul>

        <pre
          className={`p-5 rounded-lg overflow-x-auto mt-8 text-sm
          ${darkMode ? "bg-[#0f172a] text-green-300" : "bg-gray-900 text-green-300"}`}
        >
{`/* Basic CSS Example */
body {
  font-family: 'Poppins', sans-serif;
  background-color: #eef2f7;
  margin: 0;
  padding: 0;
}`}
        </pre>
      </section>

      {/* ====================== ABOUT SECTION ====================== */}
      <section
        className={`w-full py-14 px-6 transition-all duration-300
        ${darkMode ? "bg-gray-800" : "bg-gray-50"}`}
      >
        <h2
          className={`text-3xl font-bold mb-8 text-center
          ${darkMode ? "text-blue-300" : "text-[#0d47a1]"}`}
        >
          🧑‍💼 About Me
        </h2>

        <div
          className={`max-w-5xl mx-auto p-10 rounded-xl shadow-xl border
          ${darkMode ? "bg-[#1e293b] border-gray-600" : "bg-white border-gray-200"}`}
        >
          <h3
            className={`text-2xl font-semibold mb-4
            ${darkMode ? "text-blue-300" : "text-[#1a5276]"}`}
          >
            Hi! I'm Bhupendra Singh
          </h3>
          <p className="text-lg leading-relaxed">
            I'm a passionate **Frontend Developer** who loves working with  
            HTML, CSS, JavaScript, and React. I enjoy building beautiful UI,  
            solving problems and creating modern layouts.
          </p>
        </div>

        <pre
          className={`p-5 rounded-lg overflow-x-auto mt-8 text-sm
          ${darkMode ? "bg-[#0f172a] text-green-300" : "bg-gray-900 text-green-300"}`}
        >
{`/* About Section CSS */
.about-box {
  background: white;
  border: 1px solid #ddd;
  padding: 30px;
  border-radius: 12px;
}`}
        </pre>
      </section>

      {/* ====================== SKILLS GRID ====================== */}
      <section
        className={`w-full py-14 px-6 transition-all duration-300
        ${darkMode ? "bg-[#1e293b]" : "bg-white"}`}
      >
        <h2
          className={`text-3xl font-bold mb-10 text-center
          ${darkMode ? "text-blue-300" : "text-[#0d47a1]"}`}
        >
          ⚡ Skills Grid — Using CSS Grid
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4 max-w-6xl mx-auto">
          {["HTML", "CSS", "JavaScript", "React", "Tailwind", "MySQL"].map(
            (skill, i) => (
              <div
                key={i}
                className={`py-6 text-center rounded-xl font-semibold shadow hover:shadow-lg transition
                ${darkMode ? "bg-[#0f172a] text-blue-300" : "bg-[#e3f2fd] text-[#0d47a1]"}`}
              >
                {skill}
              </div>
            )
          )}
        </div>

        <pre
          className={`p-5 rounded-lg overflow-x-auto mt-8 text-sm
          ${darkMode ? "bg-[#0f172a] text-green-300" : "bg-gray-900 text-green-300"}`}
        >
{`/* CSS Grid Example */
.skills {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 15px;
}`}
        </pre>
      </section>

      {/* ====================== PROJECTS SECTION ====================== */}
      <section
        className={`w-full py-14 px-6 transition-all duration-300
        ${darkMode ? "bg-gray-800" : "bg-gray-50"}`}
      >
        <h2
          className={`text-3xl font-bold mb-10 text-center
          ${darkMode ? "text-blue-300" : "text-[#0d47a1]"}`}
        >
          🛠️ Project Showcase
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {[
            "Smart Health Monitoring System",
            "Library Management System",
            "Personal Portfolio Website",
          ].map((title, i) => (
            <div
              key={i}
              className={`p-8 rounded-xl shadow-lg border hover:shadow-2xl transition
              ${darkMode ? "bg-[#1e293b] border-gray-600" : "bg-white border"}`}
            >
              <h3
                className={`text-xl font-bold mb-2
                ${darkMode ? "text-blue-300" : "text-[#1a5276]"}`}
              >
                {title}
              </h3>
              <p className={`${darkMode ? "text-gray-300" : "text-gray-700"} mb-4`}>
                {i === 0
                  ? "IoT + ML based patient health tracking dashboard."
                  : i === 1
                  ? "Digital library using Python + MySQL."
                  : "Responsive portfolio made with pure CSS."}
              </p>
              <button
                className={`font-semibold hover:underline
                ${darkMode ? "text-blue-300" : "text-[#0d47a1]"}`}
              >
                View Project →
              </button>
            </div>
          ))}
        </div>

        <pre
          className={`p-5 rounded-lg overflow-x-auto mt-8 text-sm
          ${darkMode ? "bg-[#0f172a] text-green-300" : "bg-gray-900 text-green-300"}`}
        >
{`/* Project Card CSS */
.project-card {
  padding: 25px;
  border-radius: 12px;
  background: white;
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
}`}
        </pre>
      </section>

      {/* ====================== CONTACT SECTION ====================== */}
      <section
        className={`w-full py-14 px-6 transition-all duration-300
        ${darkMode ? "bg-[#1e293b]" : "bg-white"}`}
      >
        <h2
          className={`text-3xl font-bold mb-6 text-center
          ${darkMode ? "text-blue-300" : "text-[#0d47a1]"}`}
        >
          📬 Contact Me
        </h2>

        <div
          className={`max-w-4xl mx-auto p-8 rounded-xl shadow border-l-8
          ${darkMode
            ? "bg-[#0f172a] border-blue-500 text-blue-200"
            : "bg-blue-50 border-blue-600 text-[#222]"}`}
        >
          <p className="text-lg mb-2">
            <strong>Email:</strong> <span className="text-blue-700">bhupendra@example.com</span>
          </p>
          <p className="text-lg">
            <strong>LinkedIn:</strong> <span className="text-blue-700">linkedin.com/in/bhupendra</span>
          </p>
        </div>
      </section>

      {/* ====================== FINAL PORTFOLIO PREVIEW ====================== */}
      <section
        className={`w-full py-16 px-6 transition-all duration-300
        ${darkMode ? "bg-[#0f172a]" : "bg-gradient-to-r from-gray-100 to-gray-200"}`}
      >
        <h2
          className={`text-3xl font-bold mb-6 text-center
          ${darkMode ? "text-blue-300" : "text-[#0d47a1]"}`}
        >
          🎉 Final Portfolio Preview
        </h2>

        <div
          className={`max-w-3xl mx-auto p-10 rounded-2xl shadow-xl text-center
          ${darkMode ? "bg-[#1e293b] text-gray-200" : "bg-white text-[#222]"}`}
        >
          <h3
            className={`text-3xl font-bold mb-2
            ${darkMode ? "text-blue-300" : "text-[#1a5276]"}`}
          >
            Bhupendra Singh
          </h3>
          <p className={`${darkMode ? "text-gray-300" : "text-gray-700"} mb-6`}>
            Frontend Developer • CSS Expert • React Learner
          </p>

          <button
            className={`px-8 py-3 rounded-lg shadow transition
            ${darkMode ? "bg-[#38bdf8] text-black" : "bg-[#1a5276] text-white hover:bg-[#0d3c63]"}`}
          >
            Download Resume 📄
          </button>
        </div>

        <pre
          className={`p-5 rounded-lg overflow-x-auto mt-8 text-sm max-w-4xl mx-auto
          ${darkMode ? "bg-[#0f172a] text-green-300" : "bg-gray-900 text-green-300"}`}
        >
{`/* Button Styling */
button {
  background-color: #1a5276;
  color: white;
  padding: 12px 25px;
  border-radius: 8px;
}`}
        </pre>
      </section>

      {/* ====================== FOOTER ====================== */}
      <footer
        className={`w-full text-center py-6 transition-all duration-300
        ${darkMode ? "bg-[#1e293b] text-gray-200" : "bg-[#0d47a1] text-white"}`}
      >
        <p>Created with ❤️ by <strong>Bhupendra Singh</strong></p>
        <p>CSS Final Project • 2025</p>
      </footer>

    </div>
  );
};

export default FinalProject;
