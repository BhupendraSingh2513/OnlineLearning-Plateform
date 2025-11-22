import React, { useContext } from "react";
import { ThemeContext } from "../../../../contexts/ThemeContext";

const PortfolioTutorial = () => {
  const { darkMode } = useContext(ThemeContext);

  return (
    <div
      className={`min-h-screen w-full py-10 px-6 transition-colors duration-300 
      ${darkMode ? "bg-gray-900 text-gray-100" : "bg-[#f5f7fa] text-[#222]"}`}
    >
      <div
        className={`w-full shadow-lg rounded-none sm:rounded-xl p-10 sm:p-12 border-t-4 transition-colors duration-300
        ${darkMode ? "bg-gray-800 border-blue-400" : "bg-white border-[#1a5276]"}`}
      >

        {/* Title */}
        <h1
          className={`text-3xl sm:text-4xl font-bold text-center mb-6 transition-colors
          ${darkMode ? "text-blue-300" : "text-[#1a5276]"}`}
        >
          🎨 CSS Project Tutorial — Build a Portfolio Page
        </h1>

        <p className="text-lg mb-4">
          In this project tutorial, you will learn how to build a clean, modern
          <strong className={`${darkMode ? "text-blue-300" : "text-blue-600"}`}>
            {" "}Portfolio Website{" "}
          </strong>
          using HTML & CSS concepts like
          <strong> layout, box model, typography, flexbox, buttons, and responsive design.</strong>
        </p>

        <hr className={`${darkMode ? "border-gray-700" : "border-gray-300"} my-8`} />

        {/* STEP 1 */}
        <h2 className={`text-2xl font-semibold mb-3 ${darkMode ? "text-blue-300" : "text-[#0d47a1]"}`}>
          📌 Step 1 — Create the Basic Structure (HTML)
        </h2>

        <p className="text-lg mb-4">
          Every portfolio begins with a simple structure: header, hero, about, skills, projects, and contact.
        </p>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded-lg mb-6 overflow-x-auto">
{`<div class="container">
  <header>My Portfolio</header>
  <section class="hero">...</section>
  <section class="about">...</section>
  <section class="projects">...</section>
  <section class="contact">...</section>
</div>`}
        </pre>

        <hr className={`${darkMode ? "border-gray-700" : "border-gray-300"} my-8`} />

        {/* STEP 2 */}
        <h2 className={`text-2xl font-semibold mb-3 ${darkMode ? "text-blue-300" : "text-[#0d47a1]"}`}>
          📌 Step 2 — Add Styling Using CSS
        </h2>

        <p className="text-lg mb-4">
          Add styling using concepts like <strong>padding, margin, borders, display, and flexbox.</strong>
        </p>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded-lg mb-6 overflow-x-auto">
{`body {
  font-family: 'Poppins', sans-serif;
  background: #f5f7fa;
}

header {
  text-align: center;
  padding: 20px;
  font-size: 32px;
  background: #1a5276;
  color: white;
  font-weight: bold;
}

.hero {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 40px;
}

.hero img {
  width: 250px;
  border-radius: 50%;
}

button {
  background: #1a5276;
  padding: 12px 25px;
  color: white;
  border-radius: 8px;
}`}
        </pre>

        <hr className={`${darkMode ? "border-gray-700" : "border-gray-300"} my-8`} />

        {/* STEP 3 */}
        <h2 className={`text-2xl font-semibold mb-3 ${darkMode ? "text-blue-300" : "text-[#0d47a1]"}`}>
          📌 Step 3 — Final Output (Working Portfolio Layout)
        </h2>

        <p className="text-lg mb-4">
          Below is the <strong>final portfolio preview</strong> built inside React using Tailwind CSS.
        </p>

        {/* PREVIEW */}
        <div className={`p-8 rounded-lg shadow-inner transition-colors 
        ${darkMode ? "bg-gray-700" : "bg-[#eef3f6]"}`}>

          {/* HEADER */}
          <header className="bg-[#1a5276] text-white text-center py-4 text-3xl font-bold rounded">
            Bhupendra Singh — Portfolio
          </header>

          {/* HERO SECTION */}
          <section className="flex flex-col sm:flex-row justify-between items-center gap-8 mt-10">
            <div>
              <h2
                className={`text-3xl font-bold transition-colors
                ${darkMode ? "text-blue-300" : "text-[#0d47a1]"}`}
              >
                Hello, I'm Bhupendra 👋
              </h2>

              <p className="text-lg mt-2">
                I am a Frontend Developer passionate about creating beautiful and responsive websites.
              </p>

              <button className="mt-4 bg-[#1a5276] text-white px-6 py-3 rounded-lg shadow hover:bg-[#163f5a]">
                Download Resume
              </button>
            </div>

            <img
              src="https://via.placeholder.com/220"
              alt="Profile"
              className={`rounded-full shadow-xl border-4 
              ${darkMode ? "border-blue-500" : "border-[#1a5276]"}`}
            />
          </section>

          {/* ABOUT */}
          <section className="mt-12">
            <h3
              className={`text-2xl font-semibold mb-3
              ${darkMode ? "text-blue-300" : "text-[#0d47a1]"}`}
            >
              About Me
            </h3>

            <p className="text-lg leading-relaxed">
              I specialize in building modern UI with React, Tailwind CSS, and JavaScript.
              I enjoy creating projects that solve real-world problems and improve user experience.
            </p>
          </section>

          {/* SKILLS */}
          <section className="mt-12">
            <h3
              className={`text-2xl font-semibold mb-3
              ${darkMode ? "text-blue-300" : "text-[#0d47a1]"}`}
            >
              Skills
            </h3>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {["HTML","CSS","JavaScript","React","Tailwind","GitHub","MySQL","UI/UX"].map((s)=>(
                <div key={s}
                  className={`p-4 shadow rounded text-center transition-colors
                  ${darkMode ? "bg-gray-600 text-gray-200" : "bg-white text-black"}`}
                >
                  {s}
                </div>
              ))}
            </div>
          </section>

          {/* PROJECTS */}
          <section className="mt-12">
            <h3
              className={`text-2xl font-semibold mb-3
              ${darkMode ? "text-blue-300" : "text-[#0d47a1]"}`}
            >
              Projects
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className={`p-5 shadow rounded transition-colors ${darkMode ? "bg-gray-600" : "bg-white"}`}>
                <h4 className="text-xl font-bold text-[#1a5276]">Smart Health Monitor</h4>
                <p className="mt-2 text-gray-300">IoT + ML-based health monitoring system.</p>
              </div>

              <div className={`p-5 shadow rounded transition-colors ${darkMode ? "bg-gray-600" : "bg-white"}`}>
                <h4 className="text-xl font-bold text-[#1a5276]">Library Management System</h4>
                <p className="mt-2 text-gray-300">Built using Python (Tkinter) + MySQL.</p>
              </div>
            </div>
          </section>

          {/* CONTACT */}
          <section className="mt-12">
            <h3
              className={`text-2xl font-semibold mb-3
              ${darkMode ? "text-blue-300" : "text-[#0d47a1]"}`}
            >
              Contact Me
            </h3>
            <p className="text-lg">
              📧 Email:{" "}
              <span className={`${darkMode ? "text-blue-300" : "text-blue-600"}`}>
                bhupendrasingh@email.com
              </span>
            </p>
            <p className="text-lg">
              💼 LinkedIn:{" "}
              <span className={`${darkMode ? "text-blue-300" : "text-blue-600"}`}>
                linkedin.com/in/bhupendrasingh
              </span>
            </p>
            <p className="text-lg">
              🐙 GitHub:{" "}
              <span className={`${darkMode ? "text-blue-300" : "text-blue-600"}`}>
                github.com/bhupendrasingh
              </span>
            </p>
          </section>
        </div>

        <hr className={`${darkMode ? "border-gray-700" : "border-gray-300"} my-8`} />

        {/* Final Notes */}
        <h2 className={`text-2xl font-semibold mb-3 ${darkMode ? "text-blue-300" : "text-[#0d47a1]"}`}>
          🎉 Your Portfolio Project is Ready!
        </h2>

        <p className="text-lg mb-6">
          You have now built a clean, modern portfolio using CSS principles like
          box model, display, units, typography, flexbox, and responsive design.
          Keep improving this project by adding animations, dark mode, or more pages!
        </p>

        {/* Footer */}
        <footer className={`text-center text-sm ${darkMode ? "text-gray-400" : "text-gray-600"}`}>
          <p>
            <strong className={`${darkMode ? "text-blue-300" : "text-blue-600"}`}>Author:</strong> Bhupendra Singh <br />
            <strong className={`${darkMode ? "text-blue-300" : "text-blue-600"}`}>Upload Date:</strong> November 2025
          </p>
        </footer>

      </div>
    </div>
  );
};

export default PortfolioTutorial;
