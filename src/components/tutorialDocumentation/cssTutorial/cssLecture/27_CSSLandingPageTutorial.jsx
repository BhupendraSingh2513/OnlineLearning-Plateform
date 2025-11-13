import React from "react";

const CSSLandingPageTutorial = () => {
  return (
    <div className="min-h-screen w-full bg-[#eef2f3] text-[#222] py-10 px-6">
      <div className="w-full bg-white shadow-lg rounded-none sm:rounded-xl p-10 sm:p-12 border-t-4 border-[#1a5276]">

        {/* Title */}
        <h1 className="text-3xl sm:text-4xl font-bold text-center text-[#1a5276] mb-6">
          🚀 CSS Project: Animated Landing Page (Step-by-Step Tutorial)
        </h1>

        <p className="text-lg mb-4">
          In this tutorial, we will build a beautiful animated landing page using 
          <strong className="text-blue-600"> CSS animations</strong> and 
          <strong className="text-blue-600"> Tailwind CSS</strong>.  
          You will learn header layout, hero animation, buttons, shadows, and floating effects.
        </p>

        <hr className="border-gray-300 my-8" />

        {/* FINAL OUTPUT PREVIEW */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-4">🎨 Final Output Preview</h2>

        <div className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-xl p-10 mb-10 relative overflow-hidden">

          {/* Floating circle animation */}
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

          {/* Hero Section */}
          <div className="animate-slideUp">
            <h2 className="text-4xl sm:text-5xl font-bold leading-tight">
              Build Stunning Websites <br /> with Modern CSS ✨
            </h2>

            <p className="mt-4 text-lg max-w-xl">
              Learn CSS animations, layouts, effects and modern UI design with this beautiful landing page project tutorial.
            </p>

            <button className="mt-6 bg-white text-blue-600 font-semibold px-6 py-3 rounded-full shadow-lg hover:scale-105 transition-all duration-300">
              Get Started 🚀
            </button>
          </div>
        </div>

        {/* Animation Styles (inside component) */}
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

        <hr className="border-gray-300 my-8" />

        {/* Tutorial Steps */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-4">
          📘 Step-by-Step Tutorial
        </h2>

        <h3 className="text-xl font-semibold text-[#1a5276] mb-2">1️⃣ Create the Landing Page Container</h3>
        <p className="text-lg mb-4">Use a gradient background and padding.</p>

        <pre className="bg-gray-100 p-5 text-[#d63384] rounded-lg mb-6 overflow-x-auto">
{`<div class="bg-gradient-to-r from-blue-500 to-purple-600 text-white p-10 rounded-xl">...</div>`}
        </pre>

        <h3 className="text-xl font-semibold text-[#1a5276] mb-2">2️⃣ Build the Header</h3>
        <pre className="bg-gray-100 p-5 text-[#d63384] rounded-lg mb-6 overflow-x-auto">
{`<header class="flex justify-between items-center">
  <h1>MyBrand</h1>
  <ul class="flex gap-6">
    <li>Home</li>
    <li>Services</li>
    <li>Contact</li>
  </ul>
</header>`}
        </pre>

        <h3 className="text-xl font-semibold text-[#1a5276] mb-2">3️⃣ Create the Hero Section</h3>
        <pre className="bg-gray-100 p-5 text-[#d63384] rounded-lg mb-6 overflow-x-auto">
{`<h2 class="text-5xl font-bold">Build Stunning Websites</h2>
<p class="mt-4">Learn CSS animations and effects easily.</p>`}
        </pre>

        <h3 className="text-xl font-semibold text-[#1a5276] mb-2">4️⃣ Animated Button</h3>
        <pre className="bg-gray-100 p-5 text-[#d63384] rounded-lg mb-6 overflow-x-auto">
{`<button class="bg-white text-blue-600 px-6 py-3 rounded-full shadow-lg 
        hover:scale-105 transition-all duration-300">
  Get Started 🚀
</button>`}
        </pre>

        <h3 className="text-xl font-semibold text-[#1a5276] mb-2">5️⃣ Add CSS Animations</h3>

        <pre className="bg-gray-100 p-5 text-[#d63384] rounded-lg mb-6 overflow-x-auto">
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

        <hr className="border-gray-300 my-8" />

        {/* Summary */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-4">📋 What You Learned</h2>

        <ul className="list-disc list-inside ml-4 text-lg mb-6">
          <li>Creating a modern landing page layout</li>
          <li>Using gradients, padding and spacing</li>
          <li>Adding CSS animations (`fadeIn`, `slideUp`)</li>
          <li>Animating buttons with hover effects</li>
          <li>Using Tailwind + custom CSS together</li>
        </ul>

        <footer className="text-center text-gray-600 text-sm mt-10">
          <p>
            <strong className="text-blue-600">Author:</strong> Bhupendra Singh <br />
            <strong className="text-blue-600">Project Upload:</strong> 2025  
          </p>
        </footer>
      </div>
    </div>
  );
};

export default CSSLandingPageTutorial;
