import React from "react";

const CSSTransformsAnimations = () => {
  return (
    <div className="min-h-screen w-full bg-[#f5f7fa] text-[#222] py-10 px-6">
      <div className="w-full bg-white shadow-lg rounded-none sm:rounded-xl p-10 sm:p-12 border-t-4 border-[#1a5276]">

        {/* Title */}
        <h1 className="text-3xl sm:text-4xl font-bold text-center text-[#1a5276] mb-6">
          🎞️ CSS Transforms & Animations — scale, rotate & keyframes
        </h1>

        <p className="text-lg mb-4">
          CSS Transforms and Animations allow you to create smooth, modern UI effects such as zooming, rotating, movement, fading, and more.
        </p>

        <hr className="border-gray-300 my-8" />

        {/* Transform Section */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">🔹 CSS Transform Property</h2>

        <p className="text-lg mb-4">
          The <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">transform</code> property allows you to
          move, scale, rotate and skew elements.
        </p>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded-lg mb-6 overflow-x-auto">
{`/* Common transforms */
transform: scale(1.2);
transform: rotate(45deg);
transform: translateX(50px);
transform: translateY(-30px);
transform: skew(10deg);`}
        </pre>

        <h3 className="text-xl font-semibold text-[#0d47a1] mb-3">💡 Live Examples:</h3>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">

          {/* Scale */}
          <div className="p-6 bg-blue-100 text-center rounded-lg shadow transition transform hover:scale-110">
            <p className="text-lg font-semibold text-[#0d47a1]">Hover to Scale</p>
          </div>

          {/* Rotate */}
          <div className="p-6 bg-green-100 text-center rounded-lg shadow transition transform hover:rotate-12">
            <p className="text-lg font-semibold text-green-700">Hover to Rotate</p>
          </div>

          {/* Translate */}
          <div className="p-6 bg-yellow-100 text-center rounded-lg shadow transition transform hover:translate-x-4">
            <p className="text-lg font-semibold text-yellow-700">Hover to Move</p>
          </div>

        </div>

        <hr className="border-gray-300 my-8" />

        {/* Keyframes Section */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">🔹 CSS Animations & Keyframes</h2>

        <p className="text-lg mb-4">
          CSS animations use <strong>@keyframes</strong> to create smooth transitions between styles.
        </p>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded-lg mb-6 overflow-x-auto">
{`/* Example animation */
@keyframes bounce {
  0% { transform: translateY(0); }
  50% { transform: translateY(-20px); }
  100% { transform: translateY(0); }
}

.box {
  animation: bounce 1s infinite;
}`}
        </pre>

        <h3 className="text-xl font-semibold text-[#0d47a1] mb-4">💡 Live Animation Example:</h3>

        <div className="flex justify-center mb-8">
          <div className="animate-bounce bg-[#1a5276] text-white px-8 py-4 rounded-lg shadow text-lg">
            Bouncing Box
          </div>
        </div>

        <hr className="border-gray-300 my-8" />

        {/* Custom Animation */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">🔹 Rotate Animation with Keyframes</h2>

        <p className="text-lg mb-4">
          You can rotate an element infinitely using a keyframe animation.
        </p>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded-lg mb-6 overflow-x-auto">
{`@keyframes spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

.loader {
  animation: spin 2s linear infinite;
}`}
        </pre>

        <div className="flex justify-center mb-10">
          <div className="w-20 h-20 border-4 border-[#1a5276] border-t-transparent rounded-full animate-spin"></div>
        </div>

        <hr className="border-gray-300 my-8" />

        {/* Summary Table */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          📋 Summary — Transforms & Animations
        </h2>

        <table className="w-full border-collapse border border-gray-300 text-center text-sm sm:text-base mb-10">
          <thead className="bg-[#1a5276] text-white">
            <tr>
              <th className="border border-gray-300 p-2">Feature</th>
              <th className="border border-gray-300 p-2">Description</th>
              <th className="border border-gray-300 p-2">Example</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border p-2">scale()</td>
              <td className="border p-2">Zooms element in/out</td>
              <td className="border p-2">scale(1.2)</td>
            </tr>
            <tr>
              <td className="border p-2">rotate()</td>
              <td className="border p-2">Rotates an element</td>
              <td className="border p-2">rotate(45deg)</td>
            </tr>
            <tr>
              <td className="border p-2">translate()</td>
              <td className="border p-2">Moves an element</td>
              <td className="border p-2">translateX(50px)</td>
            </tr>
            <tr>
              <td className="border p-2">@keyframes</td>
              <td className="border p-2">Defines animation steps</td>
              <td className="border p-2">bounce, spin</td>
            </tr>
            <tr>
              <td className="border p-2">animation</td>
              <td className="border p-2">Applies animation to element</td>
              <td className="border p-2">animation: bounce 1s infinite;</td>
            </tr>
          </tbody>
        </table>

        {/* Footer */}
        <footer className="text-center text-gray-600 text-sm mt-10">
          <p>
            <strong className="text-blue-600">Author:</strong> Bhupendra Singh <br />
            <strong className="text-blue-600">Upload Date:</strong> November 2025
          </p>
        </footer>

      </div>
    </div>
  );
};

export default CSSTransformsAnimations;
