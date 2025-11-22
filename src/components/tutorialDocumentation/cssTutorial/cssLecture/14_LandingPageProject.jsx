import React, { useContext } from "react";
import { ThemeContext } from "../../../../contexts/ThemeContext";

const LandingPageProject = () => {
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
          🌐 CSS Mini Project: Landing Page Tutorial (Hero + Features)
        </h1>

        <p className="text-lg mb-4">
          In this project, we will build a simple **Landing Page** using pure CSS &
          HTML. You will learn how to create:
        </p>

        <ul className="list-disc list-inside ml-4 text-lg mb-6">
          <li>🎯 A HERO section</li>
          <li>✨ A FEATURES section</li>
          <li>📱 Responsive layout using CSS</li>
          <li>🎨 Buttons, text styling, spacing, alignment</li>
        </ul>

        <hr className="border-gray-300 my-8" />

        {/* Hero Section Tutorial */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🔹 Step 1: HERO Section
        </h2>

        <p className="text-lg mb-4">
          The **Hero Section** is the top part of a landing page — it grabs user
          attention with a heading, description, and call-to-action button.
        </p>

        <h3 className="text-xl font-bold text-[#0d47a1] mb-2">HTML Code:</h3>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded-lg mb-6 overflow-x-auto">
{`<section class="hero">
  <h1>Welcome to Our Website</h1>
  <p>Build stunning landing pages using only HTML and CSS.</p>
  <a href="#" class="btn">Get Started</a>
</section>`}
        </pre>

        <h3 className="text-xl font-bold text-[#0d47a1] mb-2">CSS Code:</h3>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded-lg mb-6 overflow-x-auto">
{`.hero {
  text-align: center;
  padding: 100px 20px;
  background: linear-gradient(135deg, #4e73df, #1cc88a);
  color: white;
}

.hero h1 {
  font-size: 45px;
  margin-bottom: 15px;
}

.hero p {
  font-size: 20px;
  margin-bottom: 25px;
}

.hero .btn {
  padding: 12px 25px;
  background-color: white;
  color: #4e73df;
  font-weight: bold;
  border-radius: 6px;
  text-decoration: none;
  transition: 0.3s;
}

.hero .btn:hover {
  background-color: #f1f1f1;
}`}</pre>

        <hr className="border-gray-300 my-8" />

        {/* Features Tutorial */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🔹 Step 2: FEATURES Section
        </h2>

        <p className="text-lg mb-4">
          Next, we create a **3-column features section**. This shows product
          highlights using icons, headings, and short descriptions.
        </p>

        <h3 className="text-xl font-bold text-[#0d47a1] mb-2">HTML Code:</h3>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded-lg mb-6 overflow-x-auto">
{`<section class="features">
  <div class="feature-box">
    <h3>Fast</h3>
    <p>Optimized performance for all devices.</p>
  </div>

  <div class="feature-box">
    <h3>Responsive</h3>
    <p>Looks great on phones, tablets, and desktops.</p>
  </div>

  <div class="feature-box">
    <h3>Easy</h3>
    <p>Simple and clean code structure.</p>
  </div>
</section>`}
        </pre>

        <h3 className="text-xl font-bold text-[#0d47a1] mb-2">CSS Code:</h3>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded-lg mb-6 overflow-x-auto">
{`.features {
  display: flex;
  justify-content: space-around;
  padding: 60px 20px;
  background-color: #f9f9f9;
}

.feature-box {
  width: 30%;
  background: white;
  padding: 25px;
  text-align: center;
  border-radius: 8px;
  box-shadow: 0 4px 10px rgba(0,0,0,0.1);
}

.feature-box h3 {
  font-size: 22px;
  margin-bottom: 10px;
}

.feature-box p {
  color: #555;
  font-size: 16px;
}

@media (max-width: 768px) {
  .features {
    flex-direction: column;
    gap: 20px;
  }
  
  .feature-box {
    width: 100%;
  }
}`}</pre>

        <hr className="border-gray-300 my-8" />

        {/* LIVE PREVIEW */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-4">
          👀 Final Output — Live Preview
        </h2>

        <div className="border border-gray-300 rounded-lg overflow-hidden shadow-md mb-10">
          {/* HERO */}
          <div
            style={{
              background: "linear-gradient(135deg,#4e73df,#1cc88a)",
              padding: "80px 20px",
              textAlign: "center",
              color: "white",
            }}
          >
            <h1 className="text-4xl font-bold mb-2">Welcome to Our Website</h1>
            <p className="text-lg mb-4">
              Build stunning landing pages using only HTML and CSS.
            </p>
            <button className="bg-white text-[#4e73df] px-6 py-3 rounded-lg font-semibold hover:bg-gray-100">
              Get Started
            </button>
          </div>

          {/* FEATURES */}
          <div className="grid sm:grid-cols-3 gap-4 p-6 bg-gray-100">
            <div className="bg-white p-6 rounded-lg shadow text-center">
              <h3 className="text-xl font-semibold">Fast</h3>
              <p className="text-gray-600 mt-2">
                Optimized performance for all devices.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow text-center">
              <h3 className="text-xl font-semibold">Responsive</h3>
              <p className="text-gray-600 mt-2">
                Works on all screen sizes beautifully.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow text-center">
              <h3 className="text-xl font-semibold">Easy</h3>
              <p className="text-gray-600 mt-2">
                Simple and clean code structure.
              </p>
            </div>
          </div>
        </div>

        <hr className="border-gray-300 my-8" />

        {/* Summary */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">📋 What You Learned</h2>
        <ul className="list-disc list-inside ml-4 text-lg mb-6">
          <li>How to structure a landing page</li>
          <li>Hero section with gradient background</li>
          <li>3-column features layout using Flexbox</li>
          <li>Responsive design using media queries</li>
          <li>Buttons, spacing, alignment, shadows</li>
        </ul>

        {/* Footer */}
        <footer className="text-center text-gray-500 text-sm mt-10">
          <p>
            <strong className="text-blue-600">Author:</strong> Bhupendra Singh <br />
            <strong className="text-blue-600">Upload Date:</strong> December 2025
          </p>
        </footer>
      </div>
    </div>
  );
};

export default LandingPageProject;
