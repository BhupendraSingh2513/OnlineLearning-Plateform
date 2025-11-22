import React, { useContext } from "react";
import { ThemeContext } from "../../../../contexts/ThemeContext";

const LandingPageTutorial = () => {
  const { darkMode } = useContext(ThemeContext);

  return (
    <div
      className={`min-h-screen w-full py-10 px-6 transition-all duration-300
      ${darkMode ? "bg-[#0f172a] text-gray-200" : "bg-[#eef2f3] text-[#222]"}`}
    >
      <div
        className={`w-full shadow-lg rounded-none sm:rounded-xl p-10 sm:p-12 border-t-4 transition-all duration-300
        ${darkMode ? "bg-[#1e293b] border-[#38bdf8]" : "bg-white border-[#1a5276]"}`}
      >

        {/* Title */}
        <h1
          className={`text-3xl sm:text-4xl font-bold text-center mb-6
          ${darkMode ? "text-[#38bdf8]" : "text-[#1a5276]"}`}
        >
          🚀 CSS Project: Animated Landing Page (Step-by-Step Tutorial)
        </h1>

        <p className="text-lg mb-4">
          In this tutorial, we will build a beautiful animated landing page using 
          <strong className={`${darkMode ? "text-blue-300" : "text-blue-600"}`}> CSS animations</strong> and 
          <strong className={`${darkMode ? "text-blue-300" : "text-blue-600"}`}> Tailwind CSS</strong>.  
          You will learn header layout, hero animation, buttons, shadows, and floating effects.
        </p>

        <hr className={`my-8 ${darkMode ? "border-gray-600" : "border-gray-300"}`} />

        {/* FINAL OUTPUT PREVIEW */}
        <h2
          className={`text-2xl font-semibold mb-4
          ${darkMode ? "text-blue-300" : "text-[#0d47a1]"}`}
        >
          🎨 Final Output Preview
        </h2>

        <div
          className={`w-full text-white rounded-xl p-10 mb-10 relative overflow-hidden transition-all duration-300
          ${darkMode ? "bg-gradient-to-r from-[#1e3a8a] to-[#0ea5e9]" : "bg-gradient-to-r from-blue-500 to-indigo-600"}`}
        >
          <div className="absolute w-32 h-32 bg-white opacity-10 rounded-full animate-pulse top-10 right-10"></div>

          {/* Header */}
          <div className="flex justify-between items-center mb-10 animate-fadeIn">
            <h1 className="text-2xl font-bold">MyBrand</h1>
            <ul className="hidden sm:flex gap-6 font-medium">
              <li className="hover:text-gray-300 cursor-pointer">Home</li>
              <li className="hover:text-gray-300 cursor-pointer">Services</li>
              <li className="hover:text-gray-300 cursor-pointer">Contact</li>
            </ul>
          </div>

          {/* Hero */}
          <div className="animate-slideUp">
            <h2 className="text-4xl sm:text-5xl font-bold leading-tight">
              Build Stunning Websites <br /> with Modern CSS ✨
            </h2>

            <p className="mt-4 text-lg max-w-xl">
              Learn CSS animations, layouts, effects and modern UI design with this beautiful landing page project tutorial.
            </p>

            <button
              className={`mt-6 font-semibold px-6 py-3 rounded-full shadow-lg hover:scale-105 transition-all duration-300
              ${darkMode ? "bg-white text-blue-600" : "bg-white text-blue-600"}`}
            >
              Get Started 🚀
            </button>
          </div>
        </div>

        {/* Animation Style Inside Component */}
        <style>
          {`
            @keyframes fadeIn {
              from { opacity: 0; transform: translateY(-10px); }
              to { opacity: 1; transform: translateY(0); }
            }
            @keyframes slideUp {
              from { opacity: 0; transform: translateY(30px); }
              to { opacity: 1; transform: translateY(0); }
            }
            .animate-fadeIn { animation: fadeIn 1s ease forwards; }
            .animate-slideUp { animation: slideUp 1.2s ease forwards; }
          `}
        </style>

        <hr className={`my-8 ${darkMode ? "border-gray-600" : "border-gray-300"}`} />

        {/* Tutorial Steps */}
        <h2
          className={`text-2xl font-semibold mb-4
          ${darkMode ? "text-blue-300" : "text-[#0d47a1]"}`}
        >
          📘 Step-by-Step Tutorial
        </h2>

        {/* 1 */}
        <h3 className={`text-xl font-semibold mb-2 ${darkMode ? "text-blue-300" : "text-[#1a5276]"}`}>1️⃣ Create the Landing Page Container</h3>
        <p className="text-lg mb-4">Use a gradient background and padding.</p>

        <pre
          className={`p-5 rounded-lg mb-6 overflow-x-auto
          ${darkMode ? "bg-[#0f172a] text-pink-300" : "bg-gray-100 text-[#d63384]"}`}
        >
{`<div class="bg-gradient-to-r from-blue-500 to-purple-600 text-white p-10 rounded-xl">...</div>`}
        </pre>

        {/* 2 */}
        <h3 className={`text-xl font-semibold mb-2 ${darkMode ? "text-blue-300" : "text-[#1a5276]"}`}>2️⃣ Build the Header</h3>
        <pre
          className={`p-5 rounded-lg mb-6 overflow-x-auto
          ${darkMode ? "bg-[#0f172a] text-pink-300" : "bg-gray-100 text-[#d63384]"}`}
        >
{`<header class="flex justify-between items-center">
  <h1>MyBrand</h1>
  <ul class="flex gap-6">
    <li>Home</li>
    <li>Services</li>
    <li>Contact</li>
  </ul>
</header>`}
        </pre>

        {/* 3 */}
        <h3 className={`text-xl font-semibold mb-2 ${darkMode ? "text-blue-300" : "text-[#1a5276]"}`}>3️⃣ Create the Hero Section</h3>
        <pre
          className={`p-5 rounded-lg mb-6 overflow-x-auto
          ${darkMode ? "bg-[#0f172a] text-pink-300" : "bg-gray-100 text-[#d63384]"}`}
        >
{`<h2 class="text-5xl font-bold">Build Stunning Websites</h2>
<p class="mt-4">Learn CSS animations and effects easily.</p>`}
        </pre>

        {/* 4 */}
        <h3 className={`text-xl font-semibold mb-2 ${darkMode ? "text-blue-300" : "text-[#1a5276]"}`}>4️⃣ Animated Button</h3>
        <pre
          className={`p-5 rounded-lg mb-6 overflow-x-auto
          ${darkMode ? "bg-[#0f172a] text-pink-300" : "bg-gray-100 text-[#d63384]"}`}
        >
{`<button class="bg-white text-blue-600 px-6 py-3 rounded-full shadow-lg 
        hover:scale-105 transition-all duration-300">
  Get Started 🚀
</button>`}
        </pre>

        {/* 5 */}
        <h3 className={`text-xl font-semibold mb-2 ${darkMode ? "text-blue-300" : "text-[#1a5276]"}`}>5️⃣ Add CSS Animations</h3>
        <pre
          className={`p-5 rounded-lg mb-6 overflow-x-auto
          ${darkMode ? "bg-[#0f172a] text-pink-300" : "bg-gray-100 text-[#d63384]"}`}
        >
{`@keyframes fadeIn {
  from { opacity: 0; transform: translateY(-10px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes slideUp {
  from { opacity: 0; transform: translateY(30px); }
  to { opacity: 1; transform: translateY(0); }
}

.animate-fadeIn { animation: fadeIn 1s ease forwards; }
.animate-slideUp { animation: slideUp 1.2s ease forwards; }`}
        </pre>

        <hr className={`my-8 ${darkMode ? "border-gray-600" : "border-gray-300"}`} />

        {/* Summary */}
        <h2
          className={`text-2xl font-semibold mb-4
          ${darkMode ? "text-blue-300" : "text-[#0d47a1]"}`}
        >
          📋 What You Learned
        </h2>

        <ul className="list-disc list-inside ml-4 text-lg mb-6">
          <li>Creating a modern landing page layout</li>
          <li>Using gradients, padding and spacing</li>
          <li>Adding CSS animations (`fadeIn`, `slideUp`)</li>
          <li>Animating buttons with hover effects</li>
          <li>Using Tailwind + custom CSS together</li>
        </ul>

        {/* Footer */}
        <footer
          className={`text-center text-sm mt-10 
          ${darkMode ? "text-gray-400" : "text-gray-600"}`}
        >
          <p>
            <strong className={`${darkMode ? "text-blue-300" : "text-blue-600"}`}>
              Author:
            </strong> Bhupendra Singh <br />
            <strong className={`${darkMode ? "text-blue-300" : "text-blue-600"}`}>
              Project Upload:
            </strong> 2025  
          </p>
        </footer>

      </div>
    </div>
  );
};

export default LandingPageTutorial;
