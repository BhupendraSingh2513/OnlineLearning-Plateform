import React, { useContext } from "react";
import { ThemeContext } from "../../../../contexts/ThemeContext";

const Transitions = () => {
  const { darkMode } = useContext(ThemeContext);

  return (
    <div
      className={`min-h-screen w-full py-10 px-6 transition-colors duration-300
      ${darkMode ? "bg-gray-900 text-gray-100" : "bg-[#f5f7fa] text-[#222]"}`}
    >
      <div
        className={`w-full shadow-lg rounded-none sm:rounded-xl p-10 sm:p-12 border-t-4 transition-colors duration-300
        ${darkMode ? "bg-gray-800 border-blue-400" : "bg-white border-[#1a5276]"}`}
      >

        {/* Title */}
        <h1 className="text-3xl sm:text-4xl font-bold text-center text-[#1a5276] mb-8">
          🎞️ CSS Transitions — Smooth Hover Effects
        </h1>

        <p className="text-lg mb-4">
          CSS Transitions allow you to make smooth animations when a property changes —
          usually on <strong>:hover</strong>, <strong>:focus</strong>, or <strong>:active</strong>.
        </p>

        <hr className="border-gray-300 my-8" />

        {/* Basics */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🔹 What Is a CSS Transition?
        </h2>

        <p className="text-lg mb-4">
          A transition controls <strong>how fast</strong> and <strong>how smoothly</strong> a property changes.
        </p>

        <pre className="bg-gray-100 dark:bg-gray-700 text-[#d63384] p-5 rounded-lg overflow-x-auto mb-8">
{`element {
  transition: all 0.3s ease;
}`}
        </pre>

        <ul className="list-disc ml-4 text-lg mb-6">
          <li><strong>transition-property</strong> — what to animate</li>
          <li><strong>transition-duration</strong> — animation time</li>
          <li><strong>transition-timing-function</strong> — speed curve</li>
          <li><strong>transition-delay</strong> — wait before starting</li>
        </ul>

        <pre className="bg-gray-100 dark:bg-gray-700 text-[#d63384] p-5 rounded-lg overflow-x-auto mb-10">
{`button {
  transition: background-color 0.3s ease, transform 0.2s ease;
}`}
        </pre>

        <hr className="border-gray-300 my-8" />

        {/* Button Hover */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🔹 Smooth Button Hover Effect
        </h2>

        <div className="flex gap-6 mb-10">
          <button className="px-6 py-3 bg-[#4e73df] text-white rounded-lg font-semibold transition-all duration-300 hover:bg-[#2e59d9] hover:-translate-y-1 hover:shadow-lg active:scale-95">
            Hover Me
          </button>

          <button className="px-6 py-3 bg-[#1cc88a] text-white rounded-lg font-semibold transition-all duration-300 hover:bg-[#17a673] hover:-translate-y-1 hover:shadow-lg active:scale-95">
            Smooth Button
          </button>
        </div>

        <hr className="border-gray-300 my-8" />

        {/* Image Hover Zoom */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🔹 Smooth Image Zoom Hover Effect
        </h2>

        <div className="max-w-sm mx-auto mb-10">
          <div className="overflow-hidden rounded-lg shadow img-box">
            <img
              src="https://via.placeholder.com/400x250"
              className="transition-transform duration-500 hover:scale-110"
            />
          </div>
        </div>

        <hr className="border-gray-300 my-8" />

        {/* Cards */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🔹 Card Lift Hover Effect
        </h2>

        <div className="grid sm:grid-cols-3 gap-6 mb-10">
          {[1, 2, 3].map((n) => (
            <div
              key={n}
              className={`p-6 rounded-xl shadow-md transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl
              ${darkMode ? "bg-gray-700 text-gray-200" : "bg-white"}`}
            >
              <h3 className="text-xl font-semibold mb-2">Card {n}</h3>
              <p className="text-gray-600 dark:text-gray-300">
                Smooth hover animation using transitions.
              </p>
            </div>
          ))}
        </div>

        <hr className="border-gray-300 my-8" />

        {/* Summary */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          📋 Summary — CSS Transitions
        </h2>

        <ul className="list-disc ml-4 text-lg mb-6">
          <li>Use <code>transition</code> to animate state changes</li>
          <li>Hover effects feel smoother with it</li>
          <li>Use <strong>transform</strong> for performance</li>
          <li>Avoid animating width/height</li>
        </ul>

        {/* Footer */}
        <footer className="text-center text-gray-500 dark:text-gray-400 text-sm mt-10">
          <p>
            <strong className="text-blue-600">Author:</strong> Bhupendra Singh <br />
            <strong className="text-blue-600">Upload Date:</strong> January 2026
          </p>
        </footer>

      </div>
    </div>
  );
};

export default Transitions;
