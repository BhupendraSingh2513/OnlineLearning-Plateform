import React from "react";

const Tailwind = () => {
  return (
    <div className="w-full p-4 md:p-6 bg-[#f9fafb] text-gray-800 leading-7">

      {/* TITLE */}
      <h1 className="text-3xl font-bold text-blue-700 text-center border-b-2 border-blue-500 pb-2 mb-6">
        ⚛️ Tailwind CSS Complete Notes + Setup (React + Vite)
      </h1>

      {/* --------------------- 1. INTRODUCTION --------------------- */}
      <section className="bg-white shadow-md rounded-xl p-6 mb-6">
        <h2 className="text-2xl text-blue-600 font-semibold">1️⃣ Introduction</h2>

        <div className="bg-blue-100 p-4 border-l-4 border-blue-500 rounded-md mt-3">
          Tailwind CSS is a <b>utility-first CSS framework</b> for building fast and responsive
          UIs directly inside JSX.
        </div>

        <ul className="list-disc ml-6 mt-3">
          <li>🚀 Fast styling with pre-built utility classes</li>
          <li>🎨 Responsive, mobile-first, theme-based</li>
          <li>
            ⚙️ Fully customizable using <code>tailwind.config.js</code>
          </li>
        </ul>
      </section>

      {/* --------------------- 2. SETUP --------------------- */}
      <section className="bg-white shadow-md rounded-xl p-6 mb-6">
        <h2 className="text-2xl text-blue-600 font-semibold">
          2️⃣ Setup in React (Vite)
        </h2>

        <pre className="bg-[#1e293b] text-gray-100 p-4 rounded-lg overflow-x-auto">{`# Create Vite project
npm create vite@latest my-app
cd my-app
npm install

# Install Tailwind
npm install -D tailwindcss postcss autoprefixer

# Initialize Tailwind
npx tailwindcss init -p`}</pre>

        <pre className="bg-[#1e293b] text-gray-100 p-4 rounded-lg overflow-x-auto">{`// tailwind.config.js
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: { extend: {} },
  plugins: [],
}`}</pre>

        <pre className="bg-[#1e293b] text-gray-100 p-4 rounded-lg overflow-x-auto">{`/* src/index.css */
@tailwind base;
@tailwind components;
@tailwind utilities;`}</pre>

        <pre className="bg-[#1e293b] text-gray-100 p-4 rounded-lg overflow-x-auto">{`// main.jsx
import "./index.css";`}</pre>

        <div className="bg-blue-100 p-4 border-l-4 border-blue-500 rounded-md mt-4">
          ✅ Tailwind setup complete. Now use classes like{" "}
          <code>bg-blue-500 text-white p-3 rounded-lg</code>
        </div>
      </section>

      {/* --------------------- 3. UTILITY TABLE --------------------- */}
      <section className="bg-white shadow-md rounded-xl p-6 mb-6">
        <h2 className="text-2xl text-blue-600 font-semibold">
          3️⃣ Tailwind CSS Utility Reference
        </h2>

        <div className="bg-blue-100 p-4 border-l-4 border-blue-500 rounded-md mb-4">
          List of most commonly used Tailwind classes:
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border border-gray-300">
            <thead>
              <tr className="bg-blue-50">
                <th className="p-2 border">Category</th>
                <th className="p-2 border">Example Classes</th>
                <th className="p-2 border">CSS Equivalent</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border p-2">Text Color</td>
                <td className="border p-2"><code>text-gray-700</code></td>
                <td className="border p-2">color: #374151;</td>
              </tr>
              <tr>
                <td className="border p-2">Background</td>
                <td className="border p-2"><code>bg-blue-500</code></td>
                <td className="border p-2">background-color: #3b82f6;</td>
              </tr>
              <tr>
                <td className="border p-2">Padding</td>
                <td className="border p-2"><code>p-4</code></td>
                <td className="border p-2">padding: 1rem;</td>
              </tr>
              <tr>
                <td className="border p-2">Margin</td>
                <td className="border p-2"><code>m-4</code></td>
                <td className="border p-2">margin: 1rem;</td>
              </tr>
              <tr>
                <td className="border p-2">Width</td>
                <td className="border p-2"><code>w-1/2</code></td>
                <td className="border p-2">width: 50%;</td>
              </tr>
              <tr>
                <td className="border p-2">Rounded</td>
                <td className="border p-2"><code>rounded-lg</code></td>
                <td className="border p-2">border-radius: 0.5rem;</td>
              </tr>
              <tr>
                <td className="border p-2">Flexbox</td>
                <td className="border p-2"><code>flex justify-center</code></td>
                <td className="border p-2">display: flex;</td>
              </tr>
              <tr>
                <td className="border p-2">Shadow</td>
                <td className="border p-2"><code>shadow-md</code></td>
                <td className="border p-2">box-shadow: ...;</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="bg-blue-100 p-4 border-l-4 border-blue-500 rounded-md mt-4">
          ✔ Tailwind has **2000+ utilities** + support for arbitrary values like{" "}
          <code>w-[300px]</code>, <code>bg-[#bada55]</code>
        </div>
      </section>

      {/* ------------------ 4. RESPONSIVE ------------------ */}
      <section className="bg-white shadow-md rounded-xl p-6 mb-6">
        <h2 className="text-2xl font-semibold text-blue-600">4️⃣ Responsive Prefixes</h2>

        <div className="overflow-x-auto">
          <table className="w-full border border-gray-300 mt-2">
            <thead>
              <tr className="bg-blue-50">
                <th className="border p-2">Prefix</th>
                <th className="border p-2">Breakpoint</th>
                <th className="border p-2">Example</th>
              </tr>
            </thead>
            <tbody>
              <tr><td className="border p-2">sm:</td><td className="border p-2">≥ 640px</td><td className="border p-2"><code>sm:text-lg</code></td></tr>
              <tr><td className="border p-2">md:</td><td className="border p-2">≥ 768px</td><td className="border p-2"><code>md:bg-red-400</code></td></tr>
              <tr><td className="border p-2">lg:</td><td className="border p-2">≥ 1024px</td><td className="border p-2"><code>lg:w-1/2</code></td></tr>
              <tr><td className="border p-2">xl:</td><td className="border p-2">≥ 1280px</td><td className="border p-2"><code>xl:grid-cols-4</code></td></tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* ------------------ 5. RESOURCES ------------------ */}
      <section className="bg-white shadow-md rounded-xl p-6 mb-6">
        <h2 className="text-2xl text-blue-600 font-semibold">5️⃣ Useful Resources</h2>

        <ul className="list-disc ml-6 mt-2">
          <li>🔗 Official Docs: tailwindcss.com</li>
          <li>🧾 NerdCave Cheat Sheet</li>
          <li>🎨 Tailwind Class Reference</li>
          <li>🧰 Flowbite Tools</li>
        </ul>
      </section>

      {/* ------------------ SUMMARY ------------------ */}
      <section className="bg-white shadow-md rounded-xl p-6 mb-10">
        <h2 className="text-2xl text-blue-600 font-semibold">6️⃣ Summary</h2>

        <ul className="list-disc ml-6 mt-2">
          <li>Tailwind = Fast + Responsive + Utility-first</li>
          <li>Integrates perfectly with React</li>
          <li>No CSS files needed</li>
          <li>Fully customizable</li>
        </ul>

        <div className="bg-blue-100 p-4 border-l-4 border-blue-500 rounded-md mt-4">
          🚀 Formula: <code>Install → Import → Use Utilities → Build UI</code>
        </div>
      </section>

      <footer className="text-center text-gray-500 text-sm">
        🧠 Created by <b>Bhupendra Singh</b> | Tailwind CSS Notes
      </footer>
    </div>
  );
};

export default Tailwind;
