import React, { useContext } from "react";
import { ThemeContext } from "../../../../contexts/ThemeContext";

const SetupHelloWeb = () => {
  const { darkMode } = useContext(ThemeContext);

  return (
    <div
      className={`min-h-screen w-full py-10 px-6 transition-all duration-300 
      ${darkMode ? "bg-[#0f172a] text-gray-200" : "bg-[#f5f7fa] text-[#222]"}`}
    >
      <div
        className={`w-full shadow-lg rounded-none sm:rounded-xl p-10 sm:p-12 border-t-4 
        transition-all duration-300
        ${
          darkMode
            ? "bg-[#1e293b] border-[#38bdf8]"
            : "bg-white border-[#1a5276]"
        }`}
      >
        <h1
          className={`text-3xl sm:text-4xl font-bold text-center mb-6 
          ${darkMode ? "text-[#38bdf8]" : "text-[#1a5276]"}`}
        >
          🌐 HTML Setup & Hello Web
        </h1>

        <p className="text-lg mb-4">
          HTML (HyperText Markup Language) is the building block of the web.
          Below is a quick setup guide for creating an HTML file and a simple
          "Hello Web" example you can open in your browser.
        </p>

        <hr className="border-gray-500 my-8" />

        {/* Setup Section */}
        <h2
          className={`text-2xl font-semibold mb-3 
          ${darkMode ? "text-blue-300" : "text-[#0d47a1]"}`}
        >
          🔧 Setup
        </h2>

        <p className="text-lg mb-4">
          To get started you only need a text editor (VS Code, Sublime, Notepad++)
          and a modern web browser. Create a new file named{" "}
          <code
            className={`px-1.5 py-0.5 rounded 
            ${darkMode ? "bg-[#0f172a] text-pink-300" : "bg-gray-100 text-red-600"}`}
          >
            index.html
          </code>
          , paste the template below, and open it in your browser.
        </p>

        <pre
          className={`p-5 rounded-lg mb-6 overflow-x-auto 
          ${darkMode ? "bg-[#0f172a] text-pink-300" : "bg-gray-100 text-[#d63384]"}`}
        >
{`<!-- index.html -->
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Hello Web</title>
  </head>
  <body>
    <h1>Hello, Web!</h1>
  </body>
</html>`}
        </pre>

        <hr className="border-gray-500 my-8" />

        {/* Explanation Section */}
        <h2
          className={`text-2xl font-semibold mb-3 
          ${darkMode ? "text-blue-300" : "text-[#0d47a1]"}`}
        >
          📘 Hello Web — Explanation
        </h2>

        <ul className="list-disc list-inside ml-4 mb-6 text-lg">
          <li>
            <strong className={`${darkMode ? "text-blue-300" : "text-blue-600"}`}>
              &lt;!doctype html&gt;
            </strong>{" "}
            — Declares HTML5 document type.
          </li>
          <li>
            <strong className={`${darkMode ? "text-blue-300" : "text-blue-600"}`}>
              &lt;html lang="en"&gt;
            </strong>{" "}
            — Root element with language attribute.
          </li>
          <li>
            <strong className={`${darkMode ? "text-blue-300" : "text-blue-600"}`}>
              &lt;head&gt;
            </strong>{" "}
            — Metadata (title, charset, viewport).
          </li>
          <li>
            <strong className={`${darkMode ? "text-blue-300" : "text-blue-600"}`}>
              &lt;body&gt;
            </strong>{" "}
            — Visible page content (where &lt;h1&gt; lives).
          </li>
        </ul>

        <hr className="border-gray-500 my-8" />

        {/* CSS & JS Section */}
        <h2
          className={`text-2xl font-semibold mb-3 
          ${darkMode ? "text-blue-300" : "text-[#0d47a1]"}`}
        >
          🧩 Add CSS & JavaScript
        </h2>

        <p className="text-lg mb-4">
          You can include CSS and JavaScript directly or via external files.
        </p>

        <pre
          className={`p-5 rounded-lg mb-6 overflow-x-auto 
          ${darkMode ? "bg-[#0f172a] text-pink-300" : "bg-gray-100 text-[#d63384]"}`}
        >
{`<!-- index.html with CSS & JS -->
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Hello Web</title>
    <style>
      body { font-family: Arial, sans-serif; padding: 2rem; }
      h1 { color: #1a5276; }
    </style>
  </head>
  <body>
    <h1 id="greet">Hello, Web!</h1>

    <script>
      // Simple DOM interaction
      document.getElementById('greet').textContent = 'Hello, Bhupendra!';
    </script>
  </body>
</html>`}
        </pre>

        <hr className="border-gray-500 my-8" />

        {/* Tips */}
        <h2
          className={`text-2xl font-semibold mb-3 
          ${darkMode ? "text-blue-300" : "text-[#0d47a1]"}`}
        >
          ⚡ Quick Tips
        </h2>

        <ul className="list-disc list-inside ml-4 mb-6 text-lg">
          <li>Use the browser DevTools (F12) to inspect elements and console logs.</li>
          <li>Keep HTML semantic (use &lt;header&gt;, &lt;main&gt;, &lt;footer&gt;).</li>
          <li>Use a local server for better development (VS Code Live Server).</li>
        </ul>

        <hr className="border-gray-500 my-8" />

        {/* Exercise */}
        <h2
          className={`text-2xl font-semibold mb-3 
          ${darkMode ? "text-blue-300" : "text-[#0d47a1]"}`}
        >
          🧪 Small Exercise
        </h2>

        <p className="text-lg mb-4">
          Modify the sample to add a paragraph and a button. When clicked, change
          the paragraph text using JavaScript.
        </p>

        <pre
          className={`p-5 rounded-lg mb-6 overflow-x-auto 
          ${darkMode ? "bg-[#0f172a] text-pink-300" : "bg-gray-100 text-[#d63384]"}`}
        >
{`<!-- exercise snippet -->
<p id="msg">This is a sample paragraph.</p>
<button id="btn">Change Text</button>

<script>
  document.getElementById('btn').addEventListener('click', function() {
    document.getElementById('msg').textContent = 'You changed the text! 🎉';
  });
</script>`}
        </pre>

        {/* Footer */}
        <footer className="text-center text-gray-400 text-sm mt-10">
          <p>
            <strong className={`${darkMode ? "text-blue-300" : "text-blue-600"}`}>
              Author:
            </strong>{" "}
            Bhupendra Singh <br />
            <strong className={`${darkMode ? "text-blue-300" : "text-blue-600"}`}>
              Upload Date:
            </strong>{" "}
            November 2025
          </p>
        </footer>
      </div>
    </div>
  );
};

export default SetupHelloWeb;
