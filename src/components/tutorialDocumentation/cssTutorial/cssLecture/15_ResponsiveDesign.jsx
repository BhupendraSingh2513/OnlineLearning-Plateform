import React, { useContext } from "react";
import { ThemeContext } from "../../../../contexts/ThemeContext";

const ResponsiveDesign = () => {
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
          📱 Responsive Design — Mobile First Approach (CSS Tutorial)
        </h1>

        <p className="text-lg mb-4">
          Responsive Design ensures your website looks good on all screen sizes — 
          mobile, tablet, and desktop.  
          The **mobile-first approach** means we design for small screens first,
          then add media queries for larger screens.
        </p>

        <hr className="border-gray-300 my-8" />

        {/* SECTION: What is Mobile First */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🔹 What is Mobile-First Design?
        </h2>

        <p className="text-lg mb-4">
          Mobile-first means writing **default CSS for mobile screen sizes**, then adding
          media queries for tablets, laptops, and desktops.
        </p>

        <div className="bg-blue-50 border-l-4 border-blue-600 p-4 text-blue-700 rounded mb-6">
          <strong>Default CSS = Mobile styles  
          <br />Media Queries = Bigger screens</strong>
        </div>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded-lg mb-8 overflow-x-auto">
{`/* Mobile First (default) */
.box {
  width: 100%;
  font-size: 16px;
}

/* Tablet and above */
@media (min-width: 768px) {
  .box {
    width: 50%;
  }
}

/* Desktop and above */
@media (min-width: 1024px) {
    width: 33%;
    font-size: 18px;
}`}
        </pre>

        <hr className="border-gray-300 my-8" />

        {/* SECTION: Breakpoints */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🔹 Common Breakpoints (Industry Standard)
        </h2>

        <table className="w-full border-collapse border border-gray-300 text-center text-sm sm:text-base mb-8">
          <thead className="bg-[#1a5276] text-white">
            <tr>
              <th className="border border-gray-300 p-2">Device</th>
              <th className="border border-gray-300 p-2">Width</th>
              <th className="border border-gray-300 p-2">Media Query</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border p-2">Mobile</td>
              <td className="border p-2">&lt;768px</td>
              <td className="border p-2">Default CSS</td>
            </tr>
            <tr>
              <td className="border p-2">Tablets</td>
              <td className="border p-2">768px+</td>
              <td className="border p-2">@media (min-width: 768px)</td>
            </tr>
            <tr>
              <td className="border p-2">Laptop</td>
              <td className="border p-2">1024px+</td>
              <td className="border p-2">@media (min-width: 1024px)</td>
            </tr>
            <tr>
              <td className="border p-2">Desktop</td>
              <td className="border p-2">1280px+</td>
              <td className="border p-2">@media (min-width: 1280px)</td>
            </tr>
          </tbody>
        </table>

        <hr className="border-gray-300 my-8" />

        {/* SECTION: Example Layout */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🔹 Mobile-First Layout Example
        </h2>

        <p className="text-lg mb-4">
          Below is a **3-box layout** that stacks on mobile and becomes a grid
          on tablets & desktops.
        </p>

        <h3 className="text-xl font-semibold text-[#0d47a1] mb-2">
          HTML:
        </h3>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded mb-4 overflow-x-auto">
{`<section class="responsive-container">
  <div class="item">Box 1</div>
  <div class="item">Box 2</div>
  <div class="item">Box 3</div>
</section>`}
        </pre>

        <h3 className="text-xl font-semibold text-[#0d47a1] mb-2">
          CSS (Mobile-First):
        </h3>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded mb-6 overflow-x-auto">
{`.responsive-container {
  padding: 20px;
}

.item {
  background-color: #4e73df;
  color: white;
  padding: 20px;
  margin-bottom: 15px;
  text-align: center;
  border-radius: 8px;
}

/* Tablet */
@media (min-width: 768px) {
  .responsive-container {
    display: flex;
    gap: 20px;
  }
  .item {
    flex: 1;
    margin-bottom: 0;
  }
}

/* Desktop */
@media (min-width: 1024px) {
  .item {
    font-size: 20px;
    padding: 30px;
  }
}`}
        </pre>

        {/* Live Output */}
        <h3 className="text-xl font-bold text-[#0d47a1] mb-4">
          👀 Live Preview (Mobile → Tablet → Desktop)
        </h3>

        <div className="border border-gray-300 rounded-lg p-6 bg-gray-50 mb-10">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="bg-[#4e73df] text-white p-6 text-center rounded-lg flex-1">
              Box 1
            </div>
            <div className="bg-[#1cc88a] text-white p-6 text-center rounded-lg flex-1">
              Box 2
            </div>
            <div className="bg-[#36b9cc] text-white p-6 text-center rounded-lg flex-1">
              Box 3
            </div>
          </div>
        </div>

        <hr className="border-gray-300 my-8" />

        {/* SECTION: Why Mobile First */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🔹 Why Mobile-First is Better?
        </h2>

        <ul className="list-disc list-inside ml-4 text-lg mb-6">
          <li>✔ Faster loading on small devices</li>
          <li>✔ Cleaner CSS (no overriding desktop styles)</li>
          <li>✔ Easier to scale up rather than scale down</li>
          <li>✔ Google recommends mobile-first for SEO</li>
        </ul>

        <div className="bg-green-100 text-green-800 p-4 rounded mb-6">
          📌 <strong>Mobile-first = write for smallest screen, scale up with media queries</strong>
        </div>

        <hr className="border-gray-300 my-8" />

        {/* Summary */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-4">
          📋 Summary — Mobile First Responsive Design
        </h2>

        <ul className="list-disc list-inside ml-4 text-lg mb-6">
          <li>Default CSS = mobile styles</li>
          <li>Use <strong>min-width</strong> media queries for bigger screens</li>
          <li>Start with a simple stacked layout, then expand to grids & flexbox</li>
          <li>Use breakpoints based on actual device sizes</li>
        </ul>

        {/* Footer */}
        <footer className="text-center text-gray-500 text-sm mt-10">
          <p>
            <strong className="text-blue-600">Author:</strong> Bhupendra Singh <br />
            <strong className="text-blue-600">Upload:</strong> December 2025
          </p>
        </footer>

      </div>
    </div>
  );
};

export default ResponsiveDesign;
