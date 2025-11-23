import React, { useEffect, useContext } from "react";
import { ThemeContext } from "../../../../contexts/ThemeContext";

const DateTime = () => {
  const { darkMode } = useContext(ThemeContext);

  useEffect(() => {
    let currentDate = new Date();
    console.log("Current Date and Time:", currentDate);

    let year = currentDate.getFullYear();
    let month = currentDate.getMonth() + 1;
    let day = currentDate.getDate();
    console.log(`Year: ${year}, Month: ${month}, Day: ${day}`);

    currentDate.setFullYear(2025);
    currentDate.setMonth(11);
    currentDate.setDate(25);
    console.log("Updated Date:", currentDate);

    let options = { year: "numeric", month: "long", day: "numeric" };
    console.log("Formatted Date:", currentDate.toLocaleDateString("en-US", options));

    let hours = currentDate.getHours();
    let minutes = currentDate.getMinutes();
    let seconds = currentDate.getSeconds();
    console.log(`Time: ${hours}:${minutes}:${seconds}`);
  }, []);

  return (
    <div
      className={`min-h-screen w-full py-10 px-6 transition-all duration-300 ${
        darkMode ? "bg-gray-900 text-gray-100" : "bg-[#f5f7fa] text-[#222]"
      }`}
    >
      <div
        className={`w-full shadow-lg rounded-none sm:rounded-xl p-10 sm:p-12 border-t-4 transition-all duration-300 ${
          darkMode ? "bg-gray-800 border-blue-400" : "bg-white border-[#1a5276]"
        }`}
      >
        <h1
          className={`text-3xl sm:text-4xl font-bold text-center mb-6 ${
            darkMode ? "text-blue-300" : "text-[#1a5276]"
          }`}
        >
          ⏰ Working with Date & Time in JavaScript
        </h1>

        <p className={`text-lg mb-4 ${darkMode ? "text-gray-300" : "text-[#222]"}`}>
          In JavaScript, the{" "}
          <strong className={darkMode ? "text-blue-300" : "text-blue-600"}>Date</strong> object is
          used to handle date and time. It allows developers to create, read, update, and format
          date/time values easily.
        </p>

        <hr className={`${darkMode ? "border-gray-600" : "border-gray-300"} my-8`} />

        <h2 className={`text-2xl font-semibold mb-3 ${
          darkMode ? "text-blue-300" : "text-[#0d47a1]"
        }`}>
          🔹 Creating a Date Object
        </h2>

        <p className={`text-lg mb-4 ${darkMode ? "text-gray-300" : "text-[#222]"}`}>
          You can create a new Date object using the{" "}
          <code className={`px-1.5 py-0.5 rounded ${
            darkMode ? "bg-gray-700 text-red-400" : "bg-gray-100 text-red-600"
          }`}>
            new Date()
          </code>{" "}
          constructor. It returns the current date and time by default.
        </p>

        <pre className={`p-4 rounded-lg text-base overflow-x-auto mb-6 ${
          darkMode ? "bg-gray-900 text-gray-100" : "bg-gray-100 text-red-600"
        }`}>
{`let currentDate = new Date();
console.log(currentDate); // Outputs current date and time`}
        </pre>

        <hr className={`${darkMode ? "border-gray-600" : "border-gray-300"} my-8`} />

        <h2 className={`text-2xl font-semibold mb-3 ${
          darkMode ? "text-blue-300" : "text-[#0d47a1]"
        }`}>
          🔹 Getting Date Components
        </h2>

        <p className={`text-lg mb-4 ${darkMode ? "text-gray-300" : "text-[#222]"}`}>
          You can extract individual parts of the date using methods like{" "}
          <code className={`px-1.5 py-0.5 rounded ${darkMode ? "bg-gray-700 text-red-400" : "bg-gray-100 text-red-600"}`}>
            getFullYear()
          </code>,{" "}
          <code className={`px-1.5 py-0.5 rounded ${darkMode ? "bg-gray-700 text-red-400" : "bg-gray-100 text-red-600"}`}>
            getMonth()
          </code>, and{" "}
          <code className={`px-1.5 py-0.5 rounded ${darkMode ? "bg-gray-700 text-red-400" : "bg-gray-100 text-red-600"}`}>
            getDate()
          </code>.
        </p>

        <pre className={`p-4 rounded-lg mb-6 overflow-x-auto ${
          darkMode ? "bg-gray-900 text-gray-100" : "bg-gray-100 text-red-600"
        }`}>
{`let year = currentDate.getFullYear();
let month = currentDate.getMonth() + 1;
let day = currentDate.getDate();
console.log(\`Year: \${year}, Month: \${month}, Day: \${day}\`);`}
        </pre>

        <hr className={`${darkMode ? "border-gray-600" : "border-gray-300"} my-8`} />

        <h2 className={`text-2xl font-semibold mb-3 ${
          darkMode ? "text-blue-300" : "text-[#0d47a1]"
        }`}>
          🔹 Setting Date Components
        </h2>

        <p className={`text-lg mb-4 ${darkMode ? "text-gray-300" : "text-[#222]"}`}>
          You can modify the existing date using setter methods such as{" "}
          <code className={`${darkMode ? "bg-gray-700 text-red-400" : "bg-gray-100 text-red-600"} px-1.5 py-0.5 rounded`}>
            setFullYear()
          </code>,{" "}
          <code className={`${darkMode ? "bg-gray-700 text-red-400" : "bg-gray-100 text-red-600"} px-1.5 py-0.5 rounded`}>
            setMonth()
          </code>{" "}
          and{" "}
          <code className={`${darkMode ? "bg-gray-700 text-red-400" : "bg-gray-100 text-red-600"} px-1.5 py-0.5 rounded`}>
            setDate()
          </code>.
        </p>

        <pre className={`p-4 rounded-lg mb-6 overflow-x-auto ${
          darkMode ? "bg-gray-900 text-gray-100" : "bg-gray-100 text-red-600"
        }`}>
{`currentDate.setFullYear(2025);
currentDate.setMonth(11);
currentDate.setDate(25);
console.log(currentDate); // Updated date: December 25, 2025`}
        </pre>

        <hr className={`${darkMode ? "border-gray-600" : "border-gray-300"} my-8`} />

        <h2 className={`text-2xl font-semibold mb-3 ${
          darkMode ? "text-blue-300" : "text-[#0d47a1]"
        }`}>
          🔹 Formatting Dates
        </h2>

        <p className={`text-lg mb-4 ${darkMode ? "text-gray-300" : "text-[#222]"}`}>
          You can format the date using{" "}
          <code className={`${darkMode ? "bg-gray-700 text-red-400" : "bg-gray-100 text-red-600"} px-1.5 py-0.5 rounded`}>
            toLocaleDateString()
          </code>{" "}
          with custom options.
        </p>

        <pre className={`p-4 rounded-lg mb-6 overflow-x-auto ${
          darkMode ? "bg-gray-900 text-gray-100" : "bg-gray-100 text-red-600"
        }`}>
{`let options = { year: 'numeric', month: 'long', day: 'numeric' };
console.log(currentDate.toLocaleDateString('en-US', options));
// Output: December 25, 2025`}
        </pre>

        <hr className={`${darkMode ? "border-gray-600" : "border-gray-300"} my-8`} />

        <h2 className={`text-2xl font-semibold mb-3 ${
          darkMode ? "text-blue-300" : "text-[#0d47a1]"
        }`}>
          🔹 Working with Time
        </h2>

        <p className={`text-lg mb-4 ${darkMode ? "text-gray-300" : "text-[#222]"}`}>
          JavaScript lets you extract and modify the time values too:
        </p>

        <pre className={`p-4 rounded-lg mb-6 overflow-x-auto ${
          darkMode ? "bg-gray-900 text-gray-100" : "bg-gray-100 text-red-600"
        }`}>
{`let hours = currentDate.getHours();
let minutes = currentDate.getMinutes();
let seconds = currentDate.getSeconds();
console.log(\`Time: \${hours}:\${minutes}:\${seconds}\`);`}
        </pre>

        <hr className={`${darkMode ? "border-gray-600" : "border-gray-300"} my-8`} />

        <h2 className={`text-2xl font-semibold mb-3 ${
          darkMode ? "text-blue-300" : "text-[#0d47a1]"
        }`}>
          🔹 Conclusion
        </h2>

        <p className={`text-lg mb-8 ${darkMode ? "text-gray-300" : "text-[#222]"}`}>
          The <strong className={darkMode ? "text-blue-300" : "text-blue-600"}>Date</strong> object
          is essential for working with <strong>time, scheduling, and timestamps</strong>. 
          Mastering date and time helps handle any real-world logic effectively.
        </p>

        <footer className={`text-center text-sm mt-10 ${
          darkMode ? "text-gray-300" : "text-gray-600"
        }`}>
          <p>
            <strong className={darkMode ? "text-blue-300" : "text-blue-600"}>
              Author:
            </strong>{" "}
            Bhupendra Singh <br />
            <strong className={darkMode ? "text-blue-300" : "text-blue-600"}>
              Upload Date:
            </strong>{" "}
            November 2025
          </p>
        </footer>
      </div>
    </div>
  );
};

export default DateTime;
