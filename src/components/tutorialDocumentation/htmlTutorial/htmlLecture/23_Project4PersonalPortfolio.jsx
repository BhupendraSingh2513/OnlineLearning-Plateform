import React, { useContext } from "react";
import { ThemeContext } from "../../../../contexts/ThemeContext";

const PersonalPortfolio = () => {
  const { darkMode } = useContext(ThemeContext);

  return (
    <div
      className={`min-h-screen w-full py-10 px-4 sm:px-8 transition-all duration-300 ${
        darkMode ? "bg-[#0d1117] text-gray-200" : "bg-[#f5f7fa] text-[#222]"
      }`}
    >
      <div
        className={`w-full shadow-lg rounded-none p-8 sm:p-10 border-t-4 transition-all duration-300 ${
          darkMode
            ? "bg-[#161b22] border-[#58a6ff] text-gray-200"
            : "bg-white border-[#1a5276] text-[#222]"
        }`}
      >
        {/* Title */}
        <h1
          className={`text-4xl font-bold text-center mb-8 transition-all ${
            darkMode ? "text-[#58a6ff]" : "text-[#1a5276]"
          }`}
        >
          💼 HTML Project — Personal Portfolio Website
        </h1>

        {/* Introduction */}
        <p className="text-lg mb-4">
          A <strong className="text-blue-600">Personal Portfolio Website</strong>
          showcases your skills, projects, and achievements. It acts as your
          <strong> digital resume</strong>, helping employers and clients learn about you.
        </p>
        <p className="text-lg mb-6">
          In this project, you’ll learn to build a clean, simple portfolio using only
          <strong> HTML and CSS</strong>, with proper structure and semantic tags.
        </p>

        <hr className={`${darkMode ? "border-gray-700" : "border-gray-300"} my-8`} />

        {/* Structure Overview */}
        <h2
          className={`text-2xl font-semibold mb-3 ${
            darkMode ? "text-[#58a6ff]" : "text-[#0d47a1]"
          }`}
        >
          🔹 Project Structure
        </h2>

        <p className="text-lg mb-4">Your portfolio website will have these main sections:</p>

        <ul className="list-disc list-inside text-lg ml-4 mb-6">
          <li>👋 <strong>Header</strong> — Your name and navigation links</li>
          <li>🧑‍💻 <strong>About</strong> — Short bio and photo</li>
          <li>⚙️ <strong>Skills</strong> — Technologies you know</li>
          <li>📂 <strong>Projects</strong> — Your work or demos</li>
          <li>📞 <strong>Contact</strong> — Email or social links</li>
        </ul>

        <hr className={`${darkMode ? "border-gray-700" : "border-gray-300"} my-8`} />

        {/* HTML Layout */}
        <h2
          className={`text-2xl font-semibold mb-3 ${
            darkMode ? "text-[#58a6ff]" : "text-[#0d47a1]"
          }`}
        >
          🧩 HTML Layout Code
        </h2>

        <pre
          className={`p-5 rounded-lg mb-8 overflow-x-auto text-sm sm:text-base ${
            darkMode
              ? "bg-[#0d1117] text-pink-400 border border-gray-700"
              : "bg-gray-100 text-[#d63384]"
          }`}
        >
{`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>My Portfolio - Bhupendra Singh</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  ...
</body>
</html>`}
        </pre>

        <hr className={`${darkMode ? "border-gray-700" : "border-gray-300"} my-8`} />

        {/* Visual Demo */}
        <h2
          className={`text-2xl font-semibold mb-3 ${
            darkMode ? "text-[#58a6ff]" : "text-[#0d47a1]"
          }`}
        >
          🎨 Visual Structure (Simplified Preview)
        </h2>

        <div
          className={`p-6 rounded-lg mb-8 text-center border ${
            darkMode ? "bg-[#21262d] border-[#58a6ff]" : "bg-[#eef5ff] border-[#1a5276]"
          }`}
        >
          <div className="bg-blue-500 text-white p-3 rounded mb-3">Header</div>
          <div className="bg-green-500 text-white p-3 rounded mb-3">About</div>
          <div className="bg-yellow-400 text-black p-3 rounded mb-3">Skills</div>
          <div className="bg-purple-500 text-white p-3 rounded mb-3">Projects</div>
          <div className="bg-pink-400 text-white p-3 rounded mb-3">Contact</div>
          <div className="bg-gray-500 text-white p-3 rounded">Footer</div>
        </div>

        <hr className={`${darkMode ? "border-gray-700" : "border-gray-300"} my-8`} />

        {/* CSS Tips */}
        <h2
          className={`text-2xl font-semibold mb-3 ${
            darkMode ? "text-[#58a6ff]" : "text-[#0d47a1]"
          }`}
        >
          🎨 Add Basic CSS Styling (style.css)
        </h2>

        <pre
          className={`p-5 rounded-lg mb-8 overflow-x-auto ${
            darkMode
              ? "bg-[#0d1117] text-pink-400 border border-gray-700"
              : "bg-gray-100 text-[#d63384]"
          }`}
        >
{`body {
  font-family: Arial;
  margin: 0;
  background: #f5f7fa;
}`}

        </pre>

        <hr className={`${darkMode ? "border-gray-700" : "border-gray-300"} my-8`} />

        {/* Key Points */}
        <h2
          className={`text-2xl font-semibold mb-3 ${
            darkMode ? "text-[#58a6ff]" : "text-[#0d47a1]"
          }`}
        >
          💡 Key Points
        </h2>

        <ul className="list-disc list-inside text-lg ml-4 mb-6">
          <li>Use semantic tags like header, main, footer.</li>
          <li>Add alt text to your profile image.</li>
          <li>Keep navigation simple.</li>
          <li>Mobile-friendly layout.</li>
        </ul>

        <hr className={`${darkMode ? "border-gray-700" : "border-gray-300"} my-8`} />

        {/* Summary Table */}
        <h2
          className={`text-2xl font-semibold mb-3 ${
            darkMode ? "text-[#58a6ff]" : "text-[#0d47a1]"
          }`}
        >
          📊 Summary of Sections
        </h2>

        <table
          className={`w-full border-collapse text-center text-sm sm:text-base mb-8 ${
            darkMode ? "border border-gray-700" : "border border-gray-300"
          }`}
        >
          <thead className={darkMode ? "bg-[#1a5276] text-white" : "bg-[#1a5276] text-white"}>
            <tr>
              <th className="border p-2">Section</th>
              <th className="border p-2">Tag Used</th>
              <th className="border p-2">Purpose</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border p-2">Header</td>
              <td className="border p-2">&lt;header&gt;, &lt;nav&gt;</td>
              <td className="border p-2">Name + Navigation</td>
            </tr>
            <tr>
              <td className="border p-2">About</td>
              <td className="border p-2">&lt;section&gt;</td>
              <td className="border p-2">Short bio</td>
            </tr>
            <tr>
              <td className="border p-2">Skills</td>
              <td className="border p-2">&lt;section&gt;, &lt;ul&gt;</td>
              <td className="border p-2">Skills list</td>
            </tr>
            <tr>
              <td className="border p-2">Projects</td>
              <td className="border p-2">&lt;section&gt;, &lt;article&gt;</td>
              <td className="border p-2">Project details</td>
            </tr>
            <tr>
              <td className="border p-2">Contact</td>
              <td className="border p-2">&lt;section&gt;, &lt;a&gt;</td>
              <td className="border p-2">Contact info</td>
            </tr>
          </tbody>
        </table>

        <hr className={`${darkMode ? "border-gray-700" : "border-gray-300"} my-8`} />

        {/* Footer */}
        <footer className="text-center text-sm mt-10">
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
