import React, { useContext } from "react";
import { ThemeContext } from "../../../../contexts/ThemeContext";

const DOM2 = () => {
  const { darkMode } = useContext(ThemeContext);

  return (
    <div
      className={`min-h-screen w-full py-10 px-6 transition-all duration-300 ${
        darkMode ? "bg-gray-900 text-gray-100" : "bg-[#f5f7fa] text-[#222]"
      }`}
    >
      <div
        className={`w-full rounded-none sm:rounded-xl p-10 sm:p-12 border-t-4 transition-all duration-300 shadow-lg ${
          darkMode
            ? "bg-gray-800 border-blue-400"
            : "bg-white border-[#1a5276]"
        }`}
      >
        <h1
          className={`text-3xl sm:text-4xl font-bold text-center mb-6 transition-all ${
            darkMode ? "text-blue-300" : "text-[#1a5276]"
          }`}
        >
          📘 DOM (Document Object Model) in JavaScript
        </h1>

        <p className="text-lg mb-6">
          The <strong className="text-blue-500">DOM</strong> represents the structure of a web
          page and allows JavaScript to access and manipulate HTML elements dynamically.
        </p>

        <hr className="border-gray-400 my-8" />

        {/* Selectors Section */}
        <h2
          className={`text-2xl font-semibold mb-4 ${
            darkMode ? "text-blue-400" : "text-[#0d47a1]"
          }`}
        >
          🔹 Selectors in DOM
        </h2>

        <p className="text-lg mb-4">
          To interact with the DOM, JavaScript provides several ways to select elements:
        </p>

        {/* Basic Selectors */}
        <section className="mt-6">
          <h3
            className={`text-xl font-semibold mb-2 ${
              darkMode ? "text-blue-300" : "text-[#0d47a1]"
            }`}
          >
            1️⃣ Basic Selectors
          </h3>

          {/* By ID */}
          <div
            className={`rounded-xl p-6 shadow-md mb-6 border ${
              darkMode ? "bg-gray-700 border-gray-600" : "bg-white border-gray-200"
            }`}
          >
            <h4 className="text-lg font-semibold mb-2">Select by ID</h4>
            <p className="text-lg">
              <code className="bg-gray-200 text-red-600 px-2 py-1 rounded">
                getElementById()
              </code>{" "}
              selects by unique ID.
            </p>
            <pre
              className={`rounded-lg p-4 mt-3 text-sm overflow-x-auto shadow-inner ${
                darkMode ? "bg-black text-green-300" : "bg-gray-100 text-black"
              }`}
            >
{`<h1 id="title">Hello</h1>
<script>
  let heading = document.getElementById("title");
  heading.style.color = "pink";
</script>`}
            </pre>
          </div>

          {/* By Class */}
          <div
            className={`rounded-xl p-6 shadow-md mb-6 border ${
              darkMode ? "bg-gray-700 border-gray-600" : "bg-white border-gray-200"
            }`}
          >
            <h4 className="text-lg font-semibold mb-2">Select by Class Name</h4>
            <pre
              className={`rounded-lg p-4 mt-3 text-sm overflow-x-auto ${
                darkMode ? "bg-black text-green-300" : "bg-gray-100 text-black"
              }`}
            >
{`<p class="para">First</p>
<p class="para">Second</p>
<script>
  let tag = document.getElementsByClassName("para");
  tag[0].style.color = "blue";
  tag[1].style.color = "red";
</script>`}
            </pre>
          </div>
        </section>

        {/* Modern Query Selectors */}
        <section className="mt-8">
          <h3
            className={`text-xl font-semibold mb-3 ${
              darkMode ? "text-blue-300" : "text-[#0d47a1]"
            }`}
          >
            2️⃣ Modern Query Selectors
          </h3>

          {/* querySelector */}
          <div
            className={`rounded-xl p-6 shadow-md mb-6 border ${
              darkMode ? "bg-gray-700 border-gray-600" : "bg-white border-gray-200"
            }`}
          >
            <h4 className="text-lg mb-2 font-semibold">
              querySelector()
            </h4>
            <pre
              className={`rounded-lg p-4 text-sm overflow-x-auto ${
                darkMode ? "bg-black text-green-300" : "bg-gray-100 text-black"
              }`}
            >
{`<h1 id="one">Hello AI</h1>
<script>
  let h1 = document.querySelector("#one");
  h1.style.color = "red";
</script>`}
            </pre>
          </div>
        </section>

        <hr className="border-gray-400 my-8" />

        {/* NodeList & HTMLCollection */}
        <h2
          className={`text-2xl font-semibold mb-3 ${
            darkMode ? "text-blue-400" : "text-[#0d47a1]"
          }`}
        >
          🔹 NodeList vs HTMLCollection
        </h2>

        <div className="overflow-x-auto mb-8">
          <table
            className={`w-full border text-left ${
              darkMode ? "border-gray-600" : "border-gray-300"
            }`}
          >
            <thead>
              <tr className={`${darkMode ? "bg-blue-700 text-white" : "bg-[#1a5276] text-white"}`}>
                <th className="p-3 border">NodeList</th>
                <th className="p-3 border">HTMLCollection</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border p-3">Can contain various node types.</td>
                <td className="border p-3">Only HTML element nodes.</td>
              </tr>
              <tr>
                <td className="border p-3">Can be live or static.</td>
                <td className="border p-3">Always live.</td>
              </tr>
              <tr>
                <td className="border p-3">Supports forEach() ✔</td>
                <td className="border p-3">Does NOT support forEach() ❌</td>
              </tr>
            </tbody>
          </table>
        </div>

        <footer className="text-center text-gray-400 text-sm mt-10">
          <p>
            <strong className="text-blue-500">Author:</strong> Bhupendra Singh <br />
            <strong className="text-blue-500">Upload Date:</strong> October 2025
          </p>
        </footer>

      </div>
    </div>
  );
};

export default DOM2;
