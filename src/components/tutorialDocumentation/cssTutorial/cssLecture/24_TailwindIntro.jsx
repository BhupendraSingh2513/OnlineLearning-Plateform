import React from "react";

const TailwindIntro = () => {
  return (
    <div className="min-h-screen w-full bg-[#f5f7fa] text-[#222] py-10 px-6">
      <div className="w-full bg-white shadow-lg rounded-none sm:rounded-xl p-10 sm:p-12 border-t-4 border-[#1a5276]">

        {/* Title */}
        <h1 className="text-3xl sm:text-4xl font-bold text-center text-[#1a5276] mb-6">
          🌬️ Tailwind CSS Introduction — Utility-First Styling
        </h1>

        <p className="text-lg mb-4">
          Tailwind CSS is a <strong className="text-blue-600">utility-first CSS framework</strong> 
          that provides low-level classes like <code>p-4</code>, <code>text-xl</code>, 
          <code>bg-blue-500</code> to build modern UI quickly — without writing custom CSS files.
        </p>

        <hr className="border-gray-300 my-8" />

        {/* What is Tailwind */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🔹 What is Utility-First Styling?
        </h2>

        <p className="text-lg mb-4">
          Utility-first means instead of writing CSS like:
        </p>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded-lg overflow-x-auto mb-6">
{`/* Traditional CSS */
.button {
  background: #1a5276;
  padding: 12px 24px;
  color: white;
  border-radius: 8px;
}`}

        </pre>

        <p className="text-lg mb-4">You directly write Tailwind classes in your HTML or JSX:</p>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded-lg overflow-x-auto mb-6">
{`<button class="bg-[#1a5276] text-white px-6 py-3 rounded-lg">
  Click Me
</button>`}
        </pre>

        <div className="bg-blue-50 border-l-4 border-blue-600 p-4 mb-6">
          <p className="text-blue-800">
            You don't create CSS classes — just combine tiny utilities to design quickly.
          </p>
        </div>

        <hr className="border-gray-300 my-8" />

        {/* Why Tailwind */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🔹 Why Use Tailwind CSS?
        </h2>

        <ul className="list-disc list-inside ml-4 mb-6 text-lg">
          <li>⚡ Build UI fast without writing CSS manually</li>
          <li>🎨 Highly customizable (colors, fonts, spacing)</li>
          <li>📱 Responsive design using simple classes (sm:, md:, lg:)</li>
          <li>🧩 No naming confusion like BEM or custom classes</li>
          <li>🛠 Perfect for React, Next.js, Vue, and modern apps</li>
        </ul>

        <hr className="border-gray-300 my-8" />

        {/* Utility Examples */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🔹 Common Tailwind Utilities
        </h2>

        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-center text-sm sm:text-base">
            <thead className="bg-[#1a5276] text-white">
              <tr>
                <th className="border border-gray-300 p-2">Category</th>
                <th className="border border-gray-300 p-2">Examples</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border p-2">Spacing</td>
                <td className="border p-2">p-4, m-2, px-6, py-3</td>
              </tr>
              <tr>
                <td className="border p-2">Colors</td>
                <td className="border p-2">bg-blue-500, text-gray-700</td>
              </tr>
              <tr>
                <td className="border p-2">Typography</td>
                <td className="border p-2">text-xl, font-bold, tracking-wide</td>
              </tr>
              <tr>
                <td className="border p-2">Flex Layout</td>
                <td className="border p-2">flex, justify-center, items-center</td>
              </tr>
              <tr>
                <td className="border p-2">Border & Radius</td>
                <td className="border p-2">rounded-lg, border-2</td>
              </tr>
              <tr>
                <td className="border p-2">Effects</td>
                <td className="border p-2">shadow-lg, opacity-75</td>
              </tr>
            </tbody>
          </table>
        </div>

        <hr className="border-gray-300 my-8" />

        {/* Live Demo */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🔹 Live Demo — Creating a Card Using Only Tailwind
        </h2>

        <div className="p-6 bg-gray-100 rounded-lg shadow-inner mb-8">
          <div className="bg-white p-6 rounded-xl shadow-lg max-w-sm mx-auto">
            <h3 className="text-xl font-semibold text-[#1a5276] mb-2">
              Tailwind Card
            </h3>
            <p className="text-gray-700 mb-4">
              This card is built using ONLY utility classes.
            </p>
            <button className="bg-[#1a5276] text-white px-5 py-2 rounded-md shadow hover:bg-[#163f5a]">
              Learn More
            </button>
          </div>
        </div>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded-lg overflow-x-auto mb-6">
{`<div class="bg-white p-6 rounded-xl shadow-lg">
  <h3 class="text-xl text-blue-700 font-semibold">Tailwind Card</h3>
  <p class="text-gray-700">This card uses utility classes only.</p>
  <button class="bg-blue-700 text-white px-5 py-2 rounded">Learn More</button>
</div>`}
        </pre>

        <hr className="border-gray-300 my-8" />

        {/* Responsive Design */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🔹 Tailwind Responsive Classes
        </h2>

        <p className="text-lg mb-4">
          Tailwind uses **mobile-first responsive prefixes** like:
        </p>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded-lg mb-4 overflow-x-auto">
{`text-lg        /* default (mobile) */
sm:text-xl     /* small screens */
md:text-2xl    /* medium screens */
lg:text-3xl    /* large screens */`}
        </pre>

        <div className="bg-green-100 text-center p-4 rounded-lg mb-8">
          <h1 className="text-lg sm:text-xl md:text-3xl lg:text-4xl font-bold text-[#0d47a1]">
            Resize the browser — text grows with breakpoints!
          </h1>
        </div>

        <hr className="border-gray-300 my-8" />

        {/* Benefits */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">🔹 Benefits of Utility-First CSS</h2>

        <ul className="list-disc list-inside ml-4 mb-8 text-lg">
          <li>No more switching between HTML & CSS files</li>
          <li>Faster development with reusable utilities</li>
          <li>You avoid naming CSS classes</li>
          <li>Massive design consistency</li>
          <li>Perfect for React components</li>
        </ul>

        <hr className="border-gray-300 my-8" />

        {/* Summary */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-4">📋 Summary — Tailwind CSS Intro</h2>

        <table className="w-full border-collapse border border-gray-300 text-center text-sm sm:text-base mb-10">
          <thead className="bg-[#1a5276] text-white">
            <tr>
              <th className="border p-2">Topic</th>
              <th className="border p-2">Explanation</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border p-2">Utility-First</td>
              <td className="border p-2">Small reusable classes instead of writing CSS</td>
            </tr>
            <tr>
              <td className="border p-2">Example</td>
              <td className="border p-2">p-4 bg-blue-500 text-white rounded-lg</td>
            </tr>
            <tr>
              <td className="border p-2">Responsive Classes</td>
              <td className="border p-2">sm:, md:, lg:, xl:</td>
            </tr>
            <tr>
              <td className="border p-2">Benefits</td>
              <td className="border p-2">Fast, clean, scalable UI development</td>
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

export default TailwindIntro;
