import React, { useContext } from "react";
import { ThemeContext } from "../../../../contexts/ThemeContext";

const IIFE = () => {
  const { darkMode } = useContext(ThemeContext);

  return (
    <div
      className={`min-h-screen w-full py-10 px-6 transition-all duration-300 ${
        darkMode ? "bg-gray-900 text-gray-100" : "bg-[#f5f7fa] text-[#222]"
      }`}
    >
      {/* Content Card */}
      <div
        className={`w-full shadow-lg rounded-none sm:rounded-xl p-10 sm:p-12 border-t-4 transition-all duration-300 ${
          darkMode ? "bg-gray-800 border-blue-400" : "bg-white border-[#1a5276]"
        }`}
      >
        {/* Heading */}
        <h1
          className={`text-3xl sm:text-4xl font-bold text-center mb-6 ${
            darkMode ? "text-blue-300" : "text-[#1a5276]"
          }`}
        >
          ⚡ Immediately Invoked Function Expression (IIFE)
        </h1>

        {/* Introduction */}
        <p className="text-lg mb-4">
          An{" "}
          <strong className={darkMode ? "text-blue-300" : "text-blue-600"}>
            Immediately Invoked Function Expression (IIFE)
          </strong>{" "}
          is a function that runs <em>immediately</em> after it is defined. It helps in{" "}
          <strong className={darkMode ? "text-blue-300" : "text-blue-600"}>
            avoiding global scope pollution
          </strong>{" "}
          and{" "}
          <strong className={darkMode ? "text-blue-300" : "text-blue-600"}>
            creating a private scope
          </strong>
          .
        </p>

        <hr className={`${darkMode ? "border-gray-600" : "border-gray-300"} my-8`} />

        {/* Syntax */}
        <h2
          className={`text-2xl font-semibold mb-3 ${
            darkMode ? "text-blue-300" : "text-[#0d47a1]"
          }`}
        >
          🔹 Syntax
        </h2>
        <pre
          className={`p-5 rounded-lg shadow-md overflow-x-auto text-sm sm:text-base font-mono mb-8 ${
            darkMode ? "bg-gray-900 text-gray-200" : "bg-gray-900 text-gray-100"
          }`}
        >
          <code>
            (function() {"{"}
            {"\n"} &nbsp;&nbsp;// Code to be executed immediately{"\n"}
            {"}"}());
          </code>
        </pre>

        <hr className={`${darkMode ? "border-gray-600" : "border-gray-300"} my-8`} />

        {/* Example */}
        <h2
          className={`text-2xl font-semibold mb-3 ${
            darkMode ? "text-blue-300" : "text-[#0d47a1]"
          }`}
        >
          🔹 Example
        </h2>
        <pre
          className={`p-5 rounded-lg shadow-md overflow-x-auto text-sm sm:text-base font-mono mb-8 ${
            darkMode ? "bg-gray-900 text-gray-200" : "bg-gray-900 text-gray-100"
          }`}
        >
          <code>{`(function() {
  console.log("IIFE executed!");
})();`}</code>
        </pre>

        <hr className={`${darkMode ? "border-gray-600" : "border-gray-300"} my-8`} />

        {/* Use Cases */}
        <h2
          className={`text-2xl font-semibold mb-3 ${
            darkMode ? "text-blue-300" : "text-[#0d47a1]"
          }`}
        >
          🔹 Use Cases
        </h2>
        <ul
          className={`list-disc list-inside ml-4 mb-6 text-lg ${
            darkMode ? "text-gray-300" : "text-[#222]"
          }`}
        >
          <li>Creating a private scope</li>
          <li>Initializing variables safely</li>
          <li>Preventing global namespace pollution</li>
        </ul>

        <p className="text-lg mb-8">
          In short,{" "}
          <strong className={darkMode ? "text-blue-300" : "text-blue-600"}>IIFEs</strong> are a simple but powerful way to
          create isolated code blocks, keeping your JavaScript{" "}
          <strong className={darkMode ? "text-blue-300" : "text-blue-600"}>
            clean and conflict-free
          </strong>
          .
        </p>

        <hr className={`${darkMode ? "border-gray-600" : "border-gray-300"} my-8`} />

        {/* Footer */}
        <footer
          className={`text-center text-sm mt-10 ${
            darkMode ? "text-gray-300" : "text-gray-600"
          }`}
        >
          <p>
            <strong className={darkMode ? "text-blue-300" : "text-blue-600"}>
              Author:
            </strong>{" "}
            Bhupendra Singh <br />
            <strong className={darkMode ? "text-blue-300" : "text-blue-600"}>
              Upload Date:
            </strong>{" "}
            October 2025
          </p>
        </footer>
      </div>
    </div>
  );
};

export default IIFE;
