import React, { useContext } from "react";
import { ThemeContext } from "../../../../contexts/ThemeContext";
import dom from "../../../../../src/assets/DOM.jpg";

const DOM1 = () => {
  const { darkMode } = useContext(ThemeContext);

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
        {/* Main Title */}
        <h1
          className={`text-3xl sm:text-4xl font-bold text-center mb-6 ${
            darkMode ? "text-blue-300" : "text-[#1a5276]"
          }`}
        >
          📘 DOM (Document Object Model) in JavaScript
        </h1>

        {/* What is DOM */}
        <section className="mb-10">
          <h2
            className={`text-2xl font-semibold mb-3 ${
              darkMode ? "text-blue-300" : "text-[#0d47a1]"
            }`}
          >
            🔹 What is DOM?
          </h2>

          <p className="text-lg mb-4">
            The <strong className="text-blue-500">Document Object Model (DOM)</strong> is a
            programming interface for web documents. It represents the structure
            of a webpage as a tree-like hierarchy.
          </p>

          <p className="text-lg mb-4">
            It allows <strong className="text-blue-500">JavaScript</strong> to interact with
            <strong className="text-blue-500"> HTML</strong> &{" "}
            <strong className="text-blue-500">CSS</strong> dynamically.
          </p>

          <pre
            className={`p-4 rounded-xl text-sm sm:text-base overflow-x-auto my-6 border-l-4 ${
              darkMode
                ? "bg-gray-900 border-blue-500 text-gray-200"
                : "bg-gray-100 border-[#1a5276] text-red-600"
            }`}
          >
{`<body>
  <div>
    <h1></h1>
    <p></p>
  </div>
</body>`}
          </pre>

          <img
            src={dom}
            alt="DOM Structure"
            className="rounded-xl mx-auto my-6 shadow-xl w-full sm:w-4/5"
          />

          <p className="text-lg mb-6 text-center font-semibold">
            The DOM helps JavaScript modify webpage elements dynamically ✨
          </p>

          <ul className="list-disc list-inside ml-4 mb-6 text-lg">
            <li>Modify HTML elements</li>
            <li>Handle events like clicks</li>
            <li>Change CSS styles dynamically</li>
            <li>Add / remove elements</li>
            <li>Interact with forms</li>
          </ul>
        </section>

        <hr className={`${darkMode ? "border-gray-700" : "border-gray-300"} my-8`} />

        {/* Window Object */}
        <section className="mb-10">
          <h2
            className={`text-2xl font-semibold mb-3 ${
              darkMode ? "text-blue-300" : "text-[#0d47a1]"
            }`}
          >
            🔹 Window Object
          </h2>

          <p className="text-lg mb-4">
            The <strong className="text-blue-500">window</strong> object is the global object in the
            browser. Everything runs inside the window environment.
          </p>

          <h3
            className={`text-xl font-semibold mb-2 ${
              darkMode ? "text-blue-300" : "text-[#1b4f72]"
            }`}
          >
            Common Window Methods
          </h3>

          <ul className="list-disc list-inside ml-4 mb-6 text-lg">
            <li>window.alert("Hi!")</li>
            <li>window.confirm("Are you sure?")</li>
            <li>window.prompt("Enter name")</li>
            <li>window.location.href</li>
            <li>window.setTimeout()</li>
            <li>window.console.log()</li>
          </ul>
        </section>

        <hr className={`${darkMode ? "border-gray-700" : "border-gray-300"} my-8`} />

        {/* Document Object */}
        <section className="mb-10">
          <h2
            className={`text-2xl font-semibold mb-3 ${
              darkMode ? "text-blue-300" : "text-[#0d47a1]"
            }`}
          >
            🔹 Document Object
          </h2>

          <p className="text-lg mb-4">
            The <strong className="text-blue-500">document</strong> object represents the loaded webpage.
          </p>

          <h3
            className={`text-xl font-semibold mb-2 ${
              darkMode ? "text-blue-300" : "text-[#1b4f72]"
            }`}
          >
            Example:
          </h3>

          <pre
            className={`p-4 rounded-xl text-sm sm:text-base overflow-x-auto border-l-4 shadow-md ${
              darkMode
                ? "bg-gray-900 border-blue-500 text-gray-200"
                : "bg-gray-100 border-[#1a5276] text-red-600"
            }`}
          >
{`let text = document.getElementById("msg");
text.innerText = "Text Changed";
text.style.color = "red";`}
          </pre>
        </section>

        {/* Footer */}
        <footer className="text-center text-sm mt-10">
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

export default DOM1;
