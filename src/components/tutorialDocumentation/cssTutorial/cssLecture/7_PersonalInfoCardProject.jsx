import React, { useContext } from "react";
import { ThemeContext } from "../../../../contexts/ThemeContext";

const PersonalInfoCard = () => {
  const { darkMode } = useContext(ThemeContext);

  return (
    <div
      className={`min-h-screen w-full py-10 px-6 transition-all duration-300 ${
        darkMode ? "bg-[#0d1117] text-gray-200" : "bg-[#f5f7fa] text-[#222]"
      }`}
    >
      <div
        className={`w-full shadow-lg border-t-4 p-10 sm:p-12 rounded-none sm:rounded-xl transition-all duration-300 ${
          darkMode
            ? "bg-[#161b22] border-[#58a6ff]"
            : "bg-white border-[#1a5276]"
        }`}
      >
        {/* Title */}
        <h1
          className={`text-3xl sm:text-4xl font-bold text-center mb-6 ${
            darkMode ? "text-[#58a6ff]" : "text-[#1a5276]"
          }`}
        >
          🧑‍💼 CSS Mini Project — Personal Info Card (Step-by-Step Tutorial)
        </h1>

        <p className="text-lg mb-4">
          In this project, we will build a beautiful{" "}
          <strong className="text-blue-600 dark:text-blue-400">
            Personal Info Card
          </strong>{" "}
          using pure CSS.
        </p>

        <ul className="list-disc list-inside ml-4 mb-6 text-lg">
          <li>CSS Box Model</li>
          <li>Padding, Margin & Border</li>
          <li>Fonts and Text Styling</li>
          <li>Rounded Corners & Shadows</li>
        </ul>

        <hr className="my-8 border-gray-500" />

        {/* HTML Code */}
        <h2
          className={`text-2xl font-semibold mb-3 ${
            darkMode ? "text-[#79c0ff]" : "text-[#0d47a1]"
          }`}
        >
          🔹 Step 1: Write the HTML Structure
        </h2>

        <pre
          className={`p-5 rounded-lg mb-6 overflow-x-auto text-[#d63384] ${
            darkMode ? "bg-[#0d1117] border border-gray-700" : "bg-gray-100"
          }`}
        >
{`<div class="card">
  <img src="profile.jpg" class="profile-img" />
  <h2 class="name">Bhupendra Singh</h2>
  <p class="bio">Web Developer | JavaScript | React</p>
  <button class="btn">Contact Me</button>
</div>`}
        </pre>

        <hr className="my-8 border-gray-500" />

        {/* CSS Code */}
        <h2
          className={`text-2xl font-semibold mb-3 ${
            darkMode ? "text-[#79c0ff]" : "text-[#0d47a1]"
          }`}
        >
          🔹 Step 2: Add CSS to Style the Card
        </h2>

        <pre
          className={`p-5 rounded-lg mb-6 overflow-x-auto text-[#d63384] ${
            darkMode ? "bg-[#0d1117] border border-gray-700" : "bg-gray-100"
          }`}
        >
{`/* Card Container */
.card {
  width: 300px;
  background-color: white;
  padding: 20px;
  margin: 20px auto;
  text-align: center;
  border-radius: 15px;
  box-shadow: 0px 5px 12px rgba(0,0,0,0.15);
}`}</pre>

        <hr className="my-8 border-gray-500" />

        {/* Final Output */}
        <h2
          className={`text-2xl font-semibold mb-3 ${
            darkMode ? "text-[#79c0ff]" : "text-[#0d47a1]"
          }`}
        >
          🔹 Step 3: Final Output Preview
        </h2>

        <div className="w-full flex justify-center mt-6 mb-10">
          <div
            className={`shadow-lg rounded-2xl p-6 w-72 text-center border transition-all duration-300 ${
              darkMode
                ? "bg-[#21262d] border-gray-600"
                : "bg-white border-gray-200"
            }`}
          >
            <img
              src="https://via.placeholder.com/120"
              alt="profile"
              className="w-28 h-28 mx-auto rounded-full border-4 border-[#1a5276] mb-4"
            />
            <h2
              className={`text-xl font-bold ${
                darkMode ? "text-[#58a6ff]" : "text-[#1a5276]"
              }`}
            >
              Bhupendra Singh
            </h2>
            <p
              className={`mb-4 ${
                darkMode ? "text-gray-300" : "text-gray-600"
              }`}
            >
              Web Developer | JavaScript | React
            </p>
            <button
              className={`px-4 py-2 rounded-lg transition ${
                darkMode
                  ? "bg-[#238636] hover:bg-[#1f6f52]"
                  : "bg-[#1a5276] text-white hover:bg-[#154360]"
              }`}
            >
              Contact Me
            </button>
          </div>
        </div>

        <hr className="my-8 border-gray-500" />

        {/* Footer */}
        <footer className="text-center text-sm mt-6">
          <p>
            <strong className={darkMode ? "text-[#58a6ff]" : "text-blue-600"}>
              Author:
            </strong>{" "}
            Bhupendra Singh
            <br />
            <strong className={darkMode ? "text-[#58a6ff]" : "text-blue-600"}>
              Upload Date:
            </strong>{" "}
            November 2025
          </p>
        </footer>
      </div>
    </div>
  );
};

export default PersonalInfoCard;
