import React, { useContext } from "react";
import { ThemeContext } from "../../../../contexts/ThemeContext";

const MediaQueries = () => {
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
          📐 CSS Media Queries — 480px, 768px & 1024px Breakpoints
        </h1>

        <p className="text-lg mb-4">
          Media Queries allow your website to **adapt to different screen sizes**.
          Using breakpoints like <strong>480px</strong>, <strong>768px</strong>, and 
          <strong>1024px</strong> is a common industry practice for phones, tablets, and laptops.
        </p>

        <hr className="border-gray-300 my-8" />

        {/* What are media queries */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🔹 What Are Media Queries?
        </h2>

        <p className="text-lg mb-4">
          Media queries apply different CSS based on **screen width**, **height**, 
          or **device type**. We mostly use width for responsive design.
        </p>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded-lg mb-8 overflow-x-auto">
{`@media (min-width: 768px) {
  /* styles for tablets and above */
}`}
        </pre>

        <hr className="border-gray-300 my-8" />

        {/* Breakpoints Table */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🔹 Common Breakpoints Guide
        </h2>

        <table className="w-full border-collapse border border-gray-300 text-center text-sm sm:text-base mb-8">
          <thead className="bg-[#1a5276] text-white">
            <tr>
              <th className="border p-2">Device</th>
              <th className="border p-2">Width</th>
              <th className="border p-2">Media Query</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border p-2">Small Phones</td>
              <td className="border p-2">0–480px</td>
              <td className="border p-2">Default CSS</td>
            </tr>
            <tr>
              <td className="border p-2">Large Phones</td>
              <td className="border p-2">480px+</td>
              <td className="border p-2">@media (min-width: 480px)</td>
            </tr>
            <tr>
              <td className="border p-2">Tablets</td>
              <td className="border p-2">768px+</td>
              <td className="border p-2">@media (min-width: 768px)</td>
            </tr>
            <tr>
              <td className="border p-2">Laptops</td>
              <td className="border p-2">1024px+</td>
              <td className="border p-2">@media (min-width: 1024px)</td>
            </tr>
          </tbody>
        </table>

        <hr className="border-gray-300 my-8" />

        {/* Full Example */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🔹 Example: Box Resizing at 480px, 768px, 1024px
        </h2>

        <p className="text-lg mb-4">
          Here is a full mobile-first example using all breakpoints:
        </p>

        <h3 className="text-xl font-semibold text-[#0d47a1] mb-2">CSS:</h3>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded-lg mb-6 overflow-x-auto">
{`/* MOBILE FIRST (0 - 479px) */
.res-box {
  width: 100%;
  padding: 20px;
  background-color: #4e73df;
  color: white;
  margin-bottom: 15px;
  text-align: center;
  border-radius: 8px;
}

/* 480px and above */
@media (min-width: 480px) {
  .res-box {
    width: 80%;
    margin: auto;
    background-color: #1cc88a;
  }
}

/* 768px and above */
@media (min-width: 768px) {
  .res-box {
    width: 60%;
    font-size: 20px;
    background-color: #36b9cc;
  }
}

/* 1024px and above */
@media (min-width: 1024px) {
  .res-box {
    width: 40%;
    font-size: 22px;
    background-color: #f6c23e;
  }
}`}
        </pre>

        {/* Live Preview */}
        <h3 className="text-xl font-bold text-[#0d47a1] mb-4">
          👀 Live Preview (Resize Screen)
        </h3>

        <div className="border border-gray-300 rounded-lg bg-gray-50 p-6 mb-10">
          <div className="text-white text-center p-6 rounded-lg font-semibold res-box-demo"
            style={{
              backgroundColor: "#4e73df",
              borderRadius: "8px",
            }}>
            Responsive Box
          </div>
        </div>

        <hr className="border-gray-300 my-8" />

        {/* How It Works */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🔹 How Media Queries Work
        </h2>

        <ul className="list-disc list-inside ml-4 text-lg mb-6">
          <li><strong>Default CSS</strong> → Mobile</li>
          <li><strong>@media (min-width: 480px)</strong> → large phones</li>
          <li><strong>@media (min-width: 768px)</strong> → tablets</li>
          <li><strong>@media (min-width: 1024px)</strong> → laptops</li>
        </ul>

        <div className="bg-yellow-100 text-yellow-900 p-4 rounded mb-6">
          💡 <strong>Mobile-first approach always uses min-width!</strong>
        </div>

        <hr className="border-gray-300 my-8" />

        {/* Summary */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          📋 Summary — 480px, 768px, 1024px
        </h2>

        <ul className="list-disc list-inside ml-4 text-lg mb-6">
          <li>0–480px → Mobile (default CSS)</li>
          <li>480px → Bigger Phones</li>
          <li>768px → Tablets</li>
          <li>1024px → Small Laptops</li>
          <li>Use <strong>min-width</strong> for mobile-first</li>
        </ul>

        {/* Footer */}
        <footer className="text-center text-gray-600 text-sm mt-10">
          <p>
            <strong className="text-blue-600">Author:</strong> Bhupendra Singh <br />
            <strong className="text-blue-600">Upload Date:</strong> December 2025
          </p>
        </footer>

      </div>
    </div>
  );
};

export default MediaQueries;
