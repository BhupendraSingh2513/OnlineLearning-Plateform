import React from "react";

const CSSPortfolioTutorial = () => {
  return (
    <div className="min-h-screen w-full bg-[#f5f7fa] text-[#222] py-10 px-6">
      <div className="w-full bg-white shadow-lg rounded-none sm:rounded-xl p-10 sm:p-12 border-t-4 border-[#1a5276]">

        {/* Title */}
        <h1 className="text-3xl sm:text-4xl font-bold text-center text-[#1a5276] mb-6">
          🎨 CSS Project Tutorial — Build a Portfolio Page
        </h1>

        <p className="text-lg mb-4">
          In this project tutorial, you will learn how to build a clean, modern 
          <strong className="text-blue-600">Portfolio Website</strong> using HTML & CSS concepts like 
          <strong> layout, box model, typography, flexbox, buttons, and responsive design.</strong>
        </p>

        <hr className="border-gray-300 my-8" />

        {/* STEP 1 */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">📌 Step 1 — Create the Basic Structure (HTML)</h2>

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

        <hr className="border-gray-300 my-8" />

        {/* STEP 2 */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">📌 Step 2 — Add Styling Using CSS</h2>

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

        <hr className="border-gray-300 my-8" />

        {/* STEP 3 */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">📌 Step 3 — Final Output (Working Portfolio Layout)</h2>

        <p className="text-lg mb-4">
          Below is the **final portfolio preview** built inside React using Tailwind CSS.
        </p>

        {/* PORTFOLIO PREVIEW */}
        <div className="bg-[#eef3f6] p-8 rounded-lg shadow-inner">

          {/* HEADER */}
          <header className="bg-[#1a5276] text-white text-center py-4 text-3xl font-bold rounded">
            Bhupendra Singh — Portfolio
          </header>

          {/* HERO SECTION */}
          <section className="flex flex-col sm:flex-row justify-between items-center gap-8 mt-10">
            <div>
              <h2 className="text-3xl font-bold text-[#0d47a1]">Hello, I'm Bhupendra 👋</h2>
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
              className="rounded-full shadow-xl border-4 border-[#1a5276]"
            />
          </section>

          {/* ABOUT SECTION */}
          <section className="mt-12">
            <h3 className="text-2xl font-semibold text-[#0d47a1] mb-3">About Me</h3>
            <p className="text-lg leading-relaxed">
              I specialize in building modern UI with React, Tailwind CSS, and JavaScript.
              I enjoy creating projects that solve real-world problems and improve user experience.
            </p>
          </section>

          {/* SKILLS */}
          <section className="mt-12">
            <h3 className="text-2xl font-semibold text-[#0d47a1] mb-3">Skills</h3>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="p-4 bg-white shadow rounded text-center">HTML</div>
              <div className="p-4 bg-white shadow rounded text-center">CSS</div>
              <div className="p-4 bg-white shadow rounded text-center">JavaScript</div>
              <div className="p-4 bg-white shadow rounded text-center">React</div>
              <div className="p-4 bg-white shadow rounded text-center">Tailwind</div>
              <div className="p-4 bg-white shadow rounded text-center">GitHub</div>
              <div className="p-4 bg-white shadow rounded text-center">MySQL</div>
              <div className="p-4 bg-white shadow rounded text-center">UI/UX</div>
            </div>
          </section>

          {/* PROJECTS */}
          <section className="mt-12">
            <h3 className="text-2xl font-semibold text-[#0d47a1] mb-3">Projects</h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="bg-white p-5 shadow rounded">
                <h4 className="text-xl font-bold text-[#1a5276]">Smart Health Monitor</h4>
                <p className="mt-2 text-gray-700">IoT + ML-based health monitoring system.</p>
              </div>

              <div className="bg-white p-5 shadow rounded">
                <h4 className="text-xl font-bold text-[#1a5276]">Library Management System</h4>
                <p className="mt-2 text-gray-700">Built using Python (Tkinter) + MySQL.</p>
              </div>
            </div>
          </section>

          {/* CONTACT */}
          <section className="mt-12">
            <h3 className="text-2xl font-semibold text-[#0d47a1] mb-3">Contact Me</h3>
            <p className="text-lg">
              📧 Email: <span className="text-blue-600">bhupendrasingh@email.com</span>
            </p>
            <p className="text-lg">
              💼 LinkedIn: <span className="text-blue-600">linkedin.com/in/bhupendrasingh</span>
            </p>
            <p className="text-lg">
              🐙 GitHub: <span className="text-blue-600">github.com/bhupendrasingh</span>
            </p>
          </section>

        </div>

        <hr className="border-gray-300 my-8" />

        {/* Final Notes */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">🎉 Your Portfolio Project is Ready!</h2>

        <p className="text-lg mb-6">
          You have now built a clean, modern portfolio using CSS principles like
          box model, display, units, typography, flexbox, and responsive design.
          Keep improving this project by adding animations, dark mode, or more pages!
        </p>

        {/* Footer */}
        <footer className="text-center text-gray-600 text-sm">
          <p>
            <strong className="text-blue-600">Author:</strong> Bhupendra Singh <br />
            <strong className="text-blue-600">Upload Date:</strong> November 2025
          </p>
        </footer>

      </div>
    </div>
  );
};

export default CSSPortfolioTutorial;
