import React from "react";

const PersonalPortfolio = () => {
  return (
    <div className="min-h-screen w-full bg-[#f5f7fa] text-[#222] py-10 px-4 sm:px-8">
      <div className="w-full bg-white shadow-lg rounded-none p-8 sm:p-10 border-t-4 border-[#1a5276]">
        {/* Title */}
        <h1 className="text-4xl font-bold text-center text-[#1a5276] mb-8">
          💼 HTML Project — Personal Portfolio Website
        </h1>

        {/* Introduction */}
        <p className="text-lg mb-4">
          A <strong className="text-blue-600">Personal Portfolio Website</strong> 
          showcases your skills, projects, and achievements. It acts as your **digital resume**, helping employers and clients learn about you.
        </p>
        <p className="text-lg mb-6">
          In this project, you’ll learn to build a clean, simple portfolio using only **HTML and CSS**, with proper structure and semantic tags.
        </p>

        <hr className="border-gray-300 my-8" />

        {/* Structure Overview */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🔹 Project Structure
        </h2>
        <p className="text-lg mb-4">
          Your portfolio website will have these main sections:
        </p>

        <ul className="list-disc list-inside text-lg ml-4 mb-6">
          <li>👋 <strong>Header</strong> — Your name and navigation links</li>
          <li>🧑‍💻 <strong>About</strong> — Short bio and photo</li>
          <li>⚙️ <strong>Skills</strong> — Technologies you know</li>
          <li>📂 <strong>Projects</strong> — Your work or demos</li>
          <li>📞 <strong>Contact</strong> — Email or social links</li>
        </ul>

        <hr className="border-gray-300 my-8" />

        {/* HTML Layout */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🧩 HTML Layout Code
        </h2>
        <p className="text-lg mb-4">
          Below is the basic HTML layout for your portfolio website:
        </p>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded-lg mb-8 overflow-x-auto">
{`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>My Portfolio - Bhupendra Singh</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>

  <header>
    <h1>Bhupendra Singh</h1>
    <nav>
      <a href="#about">About</a>
      <a href="#skills">Skills</a>
      <a href="#projects">Projects</a>
      <a href="#contact">Contact</a>
    </nav>
  </header>

  <main>
    <section id="about">
      <h2>About Me</h2>
      <img src="profile.jpg" alt="Bhupendra Singh">
      <p>Hello! I’m a web developer passionate about creating interactive and responsive websites.</p>
    </section>

    <section id="skills">
      <h2>My Skills</h2>
      <ul>
        <li>HTML5</li>
        <li>CSS3</li>
        <li>JavaScript (ES6+)</li>
        <li>React.js</li>
      </ul>
    </section>

    <section id="projects">
      <h2>My Projects</h2>
      <article>
        <h3>Smart Health Monitoring System</h3>
        <p>A healthcare IoT + ML project that tracks patient vitals.</p>
      </article>
      <article>
        <h3>Library Management System</h3>
        <p>Desktop app built using Python (Tkinter) and MySQL.</p>
      </article>
    </section>

    <section id="contact">
      <h2>Contact Me</h2>
      <p>Email: <a href="mailto:bhupendrasingh@email.com">bhupendrasingh@email.com</a></p>
      <p>LinkedIn: <a href="https://linkedin.com/in/bhupendrasingh" target="_blank">linkedin.com/in/bhupendrasingh</a></p>
    </section>
  </main>

  <footer>
    <p>© 2025 Bhupendra Singh | All Rights Reserved</p>
  </footer>

</body>
</html>`}
        </pre>

        <hr className="border-gray-300 my-8" />

        {/* Visual Demo */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🎨 Visual Structure (Simplified Preview)
        </h2>

        <div className="bg-[#eef5ff] border border-[#1a5276] p-6 rounded-lg mb-8 text-center">
          <div className="bg-blue-300 text-white p-3 rounded mb-3">Header (Name + Navigation)</div>
          <div className="bg-green-300 text-white p-3 rounded mb-3">About Section</div>
          <div className="bg-yellow-300 text-black p-3 rounded mb-3">Skills Section</div>
          <div className="bg-purple-300 text-white p-3 rounded mb-3">Projects Section</div>
          <div className="bg-pink-300 text-white p-3 rounded mb-3">Contact Section</div>
          <div className="bg-gray-400 text-white p-3 rounded">Footer</div>
        </div>

        <hr className="border-gray-300 my-8" />

        {/* CSS Tips */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🎨 Add Basic CSS Styling (style.css)
        </h2>
        <p className="text-lg mb-4">
          Use CSS to make your portfolio clean, readable, and centered.
        </p>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded-lg mb-8 overflow-x-auto">
{`body {
  font-family: Arial, sans-serif;
  margin: 0;
  background-color: #f5f7fa;
  color: #222;
}

header {
  background-color: #1a5276;
  color: white;
  text-align: center;
  padding: 1.5rem 0;
}

nav a {
  color: white;
  margin: 0 10px;
  text-decoration: none;
}

section {
  padding: 2rem;
  margin: 1rem auto;
  max-width: 800px;
  background: white;
  border-radius: 8px;
}

footer {
  background-color: #1a5276;
  color: white;
  text-align: center;
  padding: 1rem;
}`}

        </pre>

        <hr className="border-gray-300 my-8" />

        {/* Key Points */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          💡 Key Points
        </h2>
        <ul className="list-disc list-inside text-lg ml-4 mb-6">
          <li>Use <strong>&lt;section&gt;</strong> for logical grouping.</li>
          <li>Add <strong>alt</strong> text to your profile image for accessibility.</li>
          <li>Keep navigation simple and consistent.</li>
          <li>Use semantic tags: <strong>&lt;header&gt;</strong>, <strong>&lt;main&gt;</strong>, <strong>&lt;footer&gt;</strong>.</li>
          <li>Make the design mobile-friendly with CSS media queries.</li>
        </ul>

        <hr className="border-gray-300 my-8" />

        {/* Summary Table */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          📊 Summary of Sections
        </h2>
        <table className="w-full border-collapse border border-gray-300 text-center text-sm sm:text-base mb-8">
          <thead className="bg-[#1a5276] text-white">
            <tr>
              <th className="border border-gray-300 p-2">Section</th>
              <th className="border border-gray-300 p-2">Tag Used</th>
              <th className="border border-gray-300 p-2">Purpose</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border p-2">Header</td>
              <td className="border p-2">&lt;header&gt;, &lt;nav&gt;</td>
              <td className="border p-2">Name and Navigation</td>
            </tr>
            <tr>
              <td className="border p-2">About</td>
              <td className="border p-2">&lt;section&gt;</td>
              <td className="border p-2">Short bio and photo</td>
            </tr>
            <tr>
              <td className="border p-2">Skills</td>
              <td className="border p-2">&lt;section&gt;, &lt;ul&gt;</td>
              <td className="border p-2">Display your technical skills</td>
            </tr>
            <tr>
              <td className="border p-2">Projects</td>
              <td className="border p-2">&lt;section&gt;, &lt;article&gt;</td>
              <td className="border p-2">Highlight projects and experience</td>
            </tr>
            <tr>
              <td className="border p-2">Contact</td>
              <td className="border p-2">&lt;section&gt;, &lt;a&gt;</td>
              <td className="border p-2">Provide contact info and links</td>
            </tr>
          </tbody>
        </table>

        <hr className="border-gray-300 my-8" />

        {/* Conclusion */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">📋 Summary</h2>
        <ul className="list-disc list-inside text-lg ml-4 mb-6">
          <li>A personal portfolio website presents your professional profile online.</li>
          <li>Use semantic HTML tags for better structure and SEO.</li>
          <li>Include sections for About, Skills, Projects, and Contact.</li>
          <li>Style it cleanly using CSS for a professional look.</li>
        </ul>

        {/* Footer */}
        <footer className="text-center text-gray-600 text-sm mt-10">
          <p>
            <strong className="text-blue-600">Author:</strong> Bhupendra Singh <br />
            <strong className="text-blue-600">Upload Date:</strong> November 2025
          </p>
        </footer>
      </div>
    </div>
  );
};

export default PersonalPortfolio;
