import React, { useContext } from "react";
import { ThemeContext } from "../../../../contexts/ThemeContext";

const Project2SimpleBlog = () => {
  const { darkMode } = useContext(ThemeContext);

  return (
    <div
      className={`min-h-screen w-full py-10 px-4 sm:px-8 transition-all duration-300 ${
        darkMode ? "bg-[#0d1117] text-gray-200" : "bg-[#f5f7fa] text-[#222]"
      }`}
    >
      <div
        className={`w-full shadow-lg rounded-none p-8 sm:p-10 border-t-4 border-[#1a5276] transition-all duration-300 ${
          darkMode ? "bg-[#161b22] text-gray-200" : "bg-white text-[#222]"
        }`}
      >
        {/* Title */}
        <h1
          className={`text-4xl font-bold text-center mb-8 ${
            darkMode ? "text-blue-400" : "text-[#1a5276]"
          }`}
        >
          📝 Project — Simple Blog Page (HTML)
        </h1>

        {/* Introduction */}
        <p className="text-lg mb-4">
          In this project, we’ll create a{" "}
          <strong className="text-blue-600 dark:text-blue-400">simple blog page</strong>{" "}
          using only HTML5 semantic tags.
        </p>

        <p className="text-lg mb-6">
          This project helps you understand structure, semantic tags, and layout basics.
        </p>

        <hr className="border-gray-300 dark:border-gray-700 my-8" />

        {/* Structure */}
        <h2
          className={`text-2xl font-semibold mb-3 ${
            darkMode ? "text-blue-400" : "text-[#0d47a1]"
          }`}
        >
          🔹 Structure of the Blog Page
        </h2>

        <ul className="list-disc list-inside ml-4 mb-6 text-lg">
          <li><strong>&lt;header&gt;</strong> — Blog title + navigation links.</li>
          <li><strong>&lt;main&gt;</strong> — Contains posts.</li>
          <li><strong>&lt;article&gt;</strong> — Each blog post.</li>
          <li><strong>&lt;aside&gt;</strong> — Sidebar content.</li>
          <li><strong>&lt;footer&gt;</strong> — Footer section.</li>
        </ul>

        <hr className="border-gray-300 dark:border-gray-700 my-8" />

        {/* Example Code */}
        <h2
          className={`text-2xl font-semibold mb-3 ${
            darkMode ? "text-blue-400" : "text-[#0d47a1]"
          }`}
        >
          🔹 Example HTML Code
        </h2>

        <pre
          className={`p-5 rounded-lg mb-6 overflow-x-auto border transition ${
            darkMode
              ? "bg-[#1a1f29] text-pink-300 border-gray-700"
              : "bg-gray-100 text-[#d63384]"
          }`}
        >
{`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>My Simple Blog</title>
</head>
<body>

  <!-- Header Section -->
  <header>
    <h1>My Simple Blog</h1>
    <nav>
      <a href="#">Home</a> |
      <a href="#">About</a> |
      <a href="#">Contact</a>
    </nav>
  </header>

  <!-- Main Section -->
  <main>
    <article>
      <h2>My First Blog Post</h2>
      <p><em>Posted on November 12, 2025 by Bhupendra Singh</em></p>
      <p>Welcome to my first blog post... </p>
    </article>

    <article>
      <h2>Learning Web Development</h2>
      <p><em>Posted on November 10, 2025</em></p>
      <p>Web development is fun and creative...</p>
    </article>
  </main>

  <!-- Sidebar -->
  <aside>
    <h3>About Me</h3>
    <p>Hello! I'm Bhupendra Singh...</p>
  </aside>

  <!-- Footer -->
  <footer>
    <p>© 2025 My Simple Blog | Designed by Bhupendra Singh</p>
  </footer>

</body>
</html>`}
        </pre>

        <hr className="border-gray-300 dark:border-gray-700 my-8" />

        {/* Layout Preview */}
        <h2
          className={`text-2xl font-semibold mb-3 ${
            darkMode ? "text-blue-400" : "text-[#0d47a1]"
          }`}
        >
          🔹 Blog Page Layout Preview
        </h2>

        <div
          className={`p-6 rounded-lg mb-8 border transition ${
            darkMode ? "bg-[#1a1f29] border-blue-900" : "bg-[#eef5ff] border-[#1a5276]"
          }`}
        >
          <header
            className={`p-3 rounded mb-3 text-center ${
              darkMode ? "bg-blue-900 text-white" : "bg-[#1a5276] text-white"
            }`}
          >
            <h2 className="text-xl font-semibold">My Simple Blog</h2>
            <p>Home | About | Contact</p>
          </header>

          <main
            className={`rounded p-3 mb-3 border ${
              darkMode
                ? "bg-[#0e151f] border-gray-700"
                : "bg-green-50 border-green-300"
            }`}
          >
            <article
              className={`p-3 rounded mb-3 shadow ${
                darkMode ? "bg-[#161b22] text-gray-200" : "bg-white"
              }`}
            >
              <h3 className={`${darkMode ? "text-blue-300" : "text-[#1a5276]"} font-semibold`}>
                My First Blog Post
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                Posted by Bhupendra Singh
              </p>
              <p>Welcome to my first blog post! I will share my HTML journey.</p>
            </article>

            <article
              className={`p-3 rounded shadow ${
                darkMode ? "bg-[#161b22] text-gray-200" : "bg-white"
              }`}
            >
              <h3 className={`${darkMode ? "text-blue-300" : "text-[#1a5276]"} font-semibold`}>
                Learning Web Development
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                Posted on November 10, 2025
              </p>
              <p>Web development is fun and creative!</p>
            </article>
          </main>

          <aside
            className={`rounded p-3 mb-3 border ${
              darkMode
                ? "bg-yellow-900 border-yellow-700 text-gray-200"
                : "bg-yellow-50 border-yellow-300"
            }`}
          >
            <h4 className={`${darkMode ? "text-blue-300" : "text-[#0d47a1]"} font-semibold`}>
              About Me
            </h4>
            <p>I'm Bhupendra Singh, a passionate web developer.</p>
          </aside>

          <footer
            className={`p-2 text-center rounded ${
              darkMode ? "bg-gray-800 text-gray-300" : "bg-gray-200 text-gray-700"
            }`}
          >
            © 2025 My Simple Blog
          </footer>
        </div>

        <hr className="border-gray-300 dark:border-gray-700 my-8" />

        {/* Explanation */}
        <h2
          className={`text-2xl font-semibold mb-3 ${
            darkMode ? "text-blue-400" : "text-[#0d47a1]"
          }`}
        >
          🔹 Explanation
        </h2>

        <ul className="list-disc list-inside ml-4 mb-6 text-lg">
          <li><strong>&lt;header&gt;</strong> defines the top of the page.</li>
          <li><strong>&lt;nav&gt;</strong> contains the navigation links.</li>
          <li><strong>&lt;main&gt;</strong> holds the main blog content.</li>
          <li><strong>&lt;article&gt;</strong> defines each blog post.</li>
          <li><strong>&lt;aside&gt;</strong> contains sidebar content.</li>
          <li><strong>&lt;footer&gt;</strong> provides credits & copyright.</li>
        </ul>

        <hr className="border-gray-300 dark:border-gray-700 my-8" />

        {/* Table */}
        <h2
          className={`text-2xl font-semibold mb-3 ${
            darkMode ? "text-blue-400" : "text-[#0d47a1]"
          }`}
        >
          📊 Tags Used
        </h2>

        <table
          className={`w-full border-collapse text-center text-sm sm:text-base mb-8 ${
            darkMode ? "border border-gray-600" : "border border-gray-300"
          }`}
        >
          <thead className={`${darkMode ? "bg-blue-900" : "bg-[#1a5276]"} text-white`}>
            <tr>
              <th className="border p-2">Tag</th>
              <th className="border p-2">Purpose</th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td className="border p-2">&lt;header&gt;</td>
              <td className="border p-2">Contains blog title & navigation</td>
            </tr>
            <tr>
              <td className="border p-2">&lt;main&gt;</td>
              <td className="border p-2">Holds main blog posts</td>
            </tr>
            <tr>
              <td className="border p-2">&lt;article&gt;</td>
              <td className="border p-2">Individual blog post</td>
            </tr>
            <tr>
              <td className="border p-2">&lt;aside&gt;</td>
              <td className="border p-2">Sidebar content</td>
            </tr>
            <tr>
              <td className="border p-2">&lt;footer&gt;</td>
              <td className="border p-2">Footer info</td>
            </tr>
          </tbody>
        </table>

        <hr className="border-gray-300 dark:border-gray-700 my-8" />

        {/* Summary */}
        <h2
          className={`text-2xl font-semibold mb-3 ${
            darkMode ? "text-blue-400" : "text-[#0d47a1]"
          }`}
        >
          📋 Summary
        </h2>

        <ul className="list-disc list-inside ml-4 mb-6 text-lg">
          <li>A simple blog can be built using semantic HTML.</li>
          <li>Semantic tags improve structure and clarity.</li>
          <li>CSS can later enhance layout and design.</li>
          <li>This project is ideal for HTML beginners.</li>
        </ul>

        {/* Footer */}
        <footer className="text-center text-gray-600 dark:text-gray-400 text-sm mt-10">
          <p>
            <strong className="text-blue-600 dark:text-blue-400">Author:</strong>{" "}
            Bhupendra Singh <br />
            <strong className="text-blue-600 dark:text-blue-400">Upload Date:</strong>{" "}
            November 2025
          </p>
        </footer>
      </div>
    </div>
  );
};

export default Project2SimpleBlog;
