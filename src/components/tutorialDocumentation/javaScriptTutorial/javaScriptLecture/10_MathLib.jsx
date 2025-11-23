import React, { useContext } from "react";
import { ThemeContext } from "../../../../contexts/ThemeContext";

const MathLib = () => {
  const { darkMode } = useContext(ThemeContext);

  return (
    <div
      className={`min-h-screen w-full py-10 px-6 transition-all duration-300 ${
        darkMode ? "bg-gray-900 text-gray-100" : "bg-[#f5f7fa] text-[#222]"
      }`}
    >
      {/* MAIN CARD */}
      <div
        className={`w-full shadow-lg rounded-none sm:rounded-xl p-10 sm:p-12 border-t-4 transition-all duration-300 ${
          darkMode ? "bg-gray-800 border-blue-400" : "bg-white border-[#1a5276]"
        }`}
      >
        {/* HEADER */}
        <h1
          className={`text-3xl sm:text-4xl font-bold text-center mb-6 ${
            darkMode ? "text-blue-300" : "text-[#1a5276]"
          }`}
        >
          🧮 JavaScript Math Library
        </h1>

        <p
          className={`text-lg mb-6 text-center ${
            darkMode ? "text-gray-300" : "text-[#222]"
          }`}
        >
          The{" "}
          <strong className={darkMode ? "text-blue-300" : "text-blue-600"}>
            Math
          </strong>{" "}
          object provides mathematical constants and functions to perform
          accurate calculations in JavaScript.
        </p>

        <hr
          className={`${darkMode ? "border-gray-600" : "border-gray-300"} my-8`}
        />

        {/* COMMON MATH METHODS */}
        <h2
          className={`text-2xl font-semibold mb-3 ${
            darkMode ? "text-blue-300" : "text-[#0d47a1]"
          }`}
        >
          🔹 Common Math Methods
        </h2>

        <ul
          className={`list-disc list-inside ml-4 mb-8 text-lg ${
            darkMode ? "text-gray-300" : "text-[#222]"
          }`}
        >
          {[
            "Math.abs(x) - Absolute value",
            "Math.acos(x) - Arccosine (radians)",
            "Math.asin(x) - Arcsine (radians)",
            "Math.atan(x) - Arctangent (radians)",
            "Math.atan2(y, x) - Angle from x to y",
            "Math.ceil(x) - Round up",
            "Math.cos(x) - Cosine (radians)",
            "Math.exp(x) - e^x",
            "Math.floor(x) - Round down",
            "Math.log(x) - Natural log",
            "Math.max(...args) - Largest number",
            "Math.min(...args) - Smallest number",
            "Math.pow(x, n) - x raised to power n",
            "Math.random() - Random number (0 to 1)",
            "Math.round(x) - Nearest integer",
            "Math.sin(x) - Sine (radians)",
            "Math.sqrt(x) - Square root",
            "Math.tan(x) - Tangent (radians)",
          ].map((item, i) => (
            <li key={i}>
              <code
                className={`px-1.5 py-0.5 rounded ${
                  darkMode
                    ? "bg-gray-700 text-red-400"
                    : "bg-gray-100 text-red-600"
                }`}
              >
                {item.split(" - ")[0]}
              </code>{" "}
              – {item.split(" - ")[1]}
            </li>
          ))}
        </ul>

        <hr
          className={`${darkMode ? "border-gray-600" : "border-gray-300"} my-8`}
        />

        {/* EXAMPLE */}
        <h2
          className={`text-2xl font-semibold mb-3 ${
            darkMode ? "text-blue-300" : "text-[#0d47a1]"
          }`}
        >
          🔹 Example
        </h2>

        <pre
          className={`rounded-xl p-5 overflow-x-auto text-base shadow mb-8 ${
            darkMode
              ? "bg-gray-900 text-gray-100"
              : "bg-gray-100 text-[#1a5276]"
          }`}
        >{`let num = -5.7;

console.log(Math.abs(num));   // 5.7
console.log(Math.round(num)); // -6
console.log(Math.random());   // Random (0-1)
console.log(Math.pow(2, 3));  // 8
console.log(Math.sqrt(16));   // 4`}</pre>

        <hr
          className={`${darkMode ? "border-gray-600" : "border-gray-300"} my-8`}
        />

        {/* SUMMARY */}
        <h2
          className={`text-2xl font-semibold mb-3 ${
            darkMode ? "text-blue-300" : "text-[#0d47a1]"
          }`}
        >
          🔹 Summary
        </h2>

        <p
          className={`text-lg mb-8 ${
            darkMode ? "text-gray-300" : "text-[#222]"
          }`}
        >
          The{" "}
          <strong className={darkMode ? "text-blue-300" : "text-blue-600"}>
            Math
          </strong>{" "}
          object is essential for calculations, trigonometry, rounding, and
          random number generation — useful in data science, graphics, games,
          and animations.
        </p>

        {/* FOOTER */}
        <footer
          className={`text-center text-sm mt-10 ${
            darkMode ? "text-gray-300" : "text-gray-600"
          }`}
        >
          <p>
            <strong className={darkMode ? "text-blue-300" : "text-blue-600"}>
              Author:
            </strong>{" "}
            Bhupendra Singh
            <br />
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

export default MathLib;
