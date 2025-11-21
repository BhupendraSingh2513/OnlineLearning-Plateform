import React, { useContext } from "react";
import { ThemeContext } from "../../../../contexts/ThemeContext";

const FormsBasics = () => {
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
          📋 HTML — Forms Basics
        </h1>

        {/* Introduction */}
        <p className="text-lg mb-4">
          HTML <strong className="text-blue-600 dark:text-blue-400">Forms</strong> allow
          users to enter data that can be sent to a server.
        </p>

        <p className="text-lg mb-6">
          Forms are created using the{" "}
          <strong className="text-blue-600 dark:text-blue-400">&lt;form&gt;</strong>{" "}
          element, which contains input fields, labels, and buttons.
        </p>

        <hr className="border-gray-300 dark:border-gray-700 my-8" />

        {/* Structure Section */}
        <h2
          className={`text-2xl font-semibold mb-3 ${
            darkMode ? "text-blue-300" : "text-[#0d47a1]"
          }`}
        >
          🔹 Structure of a Form
        </h2>

        <pre
          className={`p-5 rounded-lg mb-6 overflow-x-auto border transition ${
            darkMode
              ? "bg-[#1a1f29] text-pink-300 border-gray-700"
              : "bg-gray-100 text-[#d63384]"
          }`}
        >
{`<form action="/submit" method="post">
  <label for="name">Name:</label>
  <input type="text" id="name" name="name">

  <label for="email">Email:</label>
  <input type="email" id="email" name="email">

  <input type="submit" value="Submit">
</form>`}
        </pre>

        <ul className="list-disc list-inside ml-4 mb-6 text-lg">
          <li><strong>action:</strong> server URL</li>
          <li><strong>method:</strong> GET or POST</li>
          <li><strong>label:</strong> describes input</li>
          <li><strong>input:</strong> collects data</li>
        </ul>

        <hr className="border-gray-300 dark:border-gray-700 my-8" />

        {/* Example Form */}
        <h2
          className={`text-2xl font-semibold mb-3 ${
            darkMode ? "text-blue-300" : "text-[#0d47a1]"
          }`}
        >
          🔹 Example — Simple Contact Form
        </h2>

        <div
          className={`p-6 rounded-lg mb-8 max-w-md mx-auto border transition ${
            darkMode ? "bg-[#1a1f29] border-blue-900" : "bg-[#eef5ff] border-[#1a5276]"
          }`}
        >
          <form className="flex flex-col gap-4">
            <label htmlFor="name" className="font-semibold text-[#0d47a1] dark:text-blue-300">
              Name:
            </label>
            <input
              type="text"
              id="name"
              placeholder="Enter your name"
              className={`p-2 rounded border focus:outline-none focus:ring-2 transition ${
                darkMode
                  ? "bg-[#0d1117] border-gray-700 text-gray-200 focus:ring-blue-500"
                  : "bg-white border-gray-300 focus:ring-[#1a5276]"
              }`}
            />

            <label htmlFor="email" className="font-semibold text-[#0d47a1] dark:text-blue-300">
              Email:
            </label>
            <input
              type="email"
              id="email"
              placeholder="Enter your email"
              className={`p-2 rounded border focus:outline-none focus:ring-2 transition ${
                darkMode
                  ? "bg-[#0d1117] border-gray-700 text-gray-200 focus:ring-blue-500"
                  : "bg-white border-gray-300 focus:ring-[#1a5276]"
              }`}
            />

            <label htmlFor="message" className="font-semibold text-[#0d47a1] dark:text-blue-300">
              Message:
            </label>
            <textarea
              id="message"
              rows="3"
              placeholder="Your message..."
              className={`p-2 rounded border focus:outline-none focus:ring-2 transition ${
                darkMode
                  ? "bg-[#0d1117] border-gray-700 text-gray-200 focus:ring-blue-500"
                  : "bg-white border-gray-300 focus:ring-[#1a5276]"
              }`}
            ></textarea>

            <button
              type="submit"
              className={`py-2 rounded transition ${
                darkMode
                  ? "bg-blue-700 hover:bg-blue-600 text-white"
                  : "bg-[#1a5276] hover:bg-[#154360] text-white"
              }`}
            >
              Submit
            </button>
          </form>
        </div>

        <p className="text-lg mb-6">
          This form uses text, email, and textarea inputs with labels & submit button.
        </p>

        <hr className="border-gray-300 dark:border-gray-700 my-8" />

        {/* Input types */}
        <h2
          className={`text-2xl font-semibold mb-3 ${
            darkMode ? "text-blue-300" : "text-[#0d47a1]"
          }`}
        >
          🔹 Common Input Types
        </h2>

        <ul className="list-disc list-inside ml-4 mb-6 text-lg">
          <li><strong>text</strong> — single-line input</li>
          <li><strong>email</strong> — email validation</li>
          <li><strong>password</strong> — hidden characters</li>
          <li><strong>number</strong> — numeric values</li>
          <li><strong>radio</strong> — choose one</li>
          <li><strong>checkbox</strong> — multiple selection</li>
          <li><strong>submit</strong> — form submission</li>
        </ul>

        <hr className="border-gray-300 dark:border-gray-700 my-8" />

        {/* Form Attributes */}
        <h2
          className={`text-2xl font-semibold mb-3 ${
            darkMode ? "text-blue-300" : "text-[#0d47a1]"
          }`}
        >
          🔹 Important Form Attributes
        </h2>

        <table
          className={`w-full border-collapse text-center text-sm sm:text-base mb-8 transition ${
            darkMode ? "border border-gray-600" : "border border-gray-300"
          }`}
        >
          <thead className={`${darkMode ? "bg-blue-900" : "bg-[#1a5276]"} text-white`}>
            <tr>
              <th className="border p-2">Attribute</th>
              <th className="border p-2">Description</th>
              <th className="border p-2">Example</th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td className="border p-2">action</td>
              <td className="border p-2">Destination URL</td>
              <td className="border p-2">action="/submit"</td>
            </tr>
            <tr>
              <td className="border p-2">method</td>
              <td className="border p-2">GET or POST</td>
              <td className="border p-2">method="post"</td>
            </tr>
            <tr>
              <td className="border p-2">required</td>
              <td className="border p-2">Makes field mandatory</td>
              <td className="border p-2">&lt;input required&gt;</td>
            </tr>
            <tr>
              <td className="border p-2">placeholder</td>
              <td className="border p-2">Hint inside field</td>
              <td className="border p-2">placeholder="Enter name"</td>
            </tr>
            <tr>
              <td className="border p-2">value</td>
              <td className="border p-2">Default value</td>
              <td className="border p-2">value="John"</td>
            </tr>
          </tbody>
        </table>

        <hr className="border-gray-300 dark:border-gray-700 my-8" />

        {/* Best Practices */}
        <h2
          className={`text-2xl font-semibold mb-3 ${
            darkMode ? "text-blue-300" : "text-[#0d47a1]"
          }`}
        >
          🌟 Best Practices
        </h2>

        <ul className="list-disc list-inside ml-4 mb-6 text-lg">
          <li>Use <strong>&lt;label&gt;</strong> for accessibility.</li>
          <li>Group fields using <strong>&lt;fieldset&gt;</strong>.</li>
          <li>Use <strong>required</strong> for validation.</li>
          <li>Provide meaningful placeholders.</li>
          <li>Keep forms mobile-friendly.</li>
        </ul>

        <hr className="border-gray-300 dark:border-gray-700 my-8" />

        {/* Summary */}
        <h2
          className={`text-2xl font-semibold mb-3 ${
            darkMode ? "text-blue-300" : "text-[#0d47a1]"
          }`}
        >
          📋 Summary
        </h2>

        <ul className="list-disc list-inside ml-4 mb-6 text-lg">
          <li>Forms collect user input.</li>
          <li>Use labels + semantic tags.</li>
          <li>Common inputs: text, email, password, checkbox, radio.</li>
          <li>Always validate user input.</li>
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

export default FormsBasics;
