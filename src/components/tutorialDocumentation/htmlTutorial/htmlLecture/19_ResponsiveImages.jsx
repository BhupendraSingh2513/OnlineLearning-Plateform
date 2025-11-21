import React, { useContext } from "react";
import { ThemeContext } from "../../../../contexts/ThemeContext";

const ResponsiveImages = () => {
  const { darkMode } = useContext(ThemeContext);

  return (
    <div
      className={`min-h-screen w-full py-10 px-4 sm:px-8 transition-all duration-300
        ${darkMode ? "bg-gray-900 text-gray-100" : "bg-[#f5f7fa] text-[#222]"}
      `}
    >
      <div
        className={`w-full shadow-lg rounded-none p-8 sm:p-10 border-t-4 transition-all duration-300
          ${darkMode ? "bg-gray-800 border-blue-400" : "bg-white border-[#1a5276]"}
        `}
      >
        {/* Title */}
        <h1
          className={`text-4xl font-bold text-center mb-8 transition-all duration-300
            ${darkMode ? "text-blue-300" : "text-[#1a5276]"}
          `}
        >
          🖼️ HTML — Responsive Images
        </h1>

        {/* Introduction */}
        <p className="text-lg mb-4">
          In modern web design, images need to look <strong>good on all devices</strong> —
          from small phones 📱 to large desktops 🖥️. This is achieved using
          <strong className="text-blue-600"> responsive images</strong>.
        </p>

        <p className="text-lg mb-6">
          Responsive images automatically <strong>adjust their size, resolution, or even source</strong>
          based on the device’s screen width or pixel density.
        </p>

        <hr className={`${darkMode ? "border-gray-600" : "border-gray-300"} my-8`} />

        {/* Why Responsive Images */}
        <h2
          className={`text-2xl font-semibold mb-3 
            ${darkMode ? "text-blue-300" : "text-[#0d47a1]"}
          `}
        >
          🌍 Why Use Responsive Images?
        </h2>

        <ul className="list-disc list-inside text-lg ml-4 mb-6">
          <li>✅ Improve page loading time on small devices.</li>
          <li>✅ Save bandwidth by loading smaller images on mobile.</li>
          <li>✅ Deliver sharper images on high-DPI displays.</li>
          <li>✅ Enhance SEO and overall user experience.</li>
        </ul>

        <hr className={`${darkMode ? "border-gray-600" : "border-gray-300"} my-8`} />

        {/* Example 1 */}
        <h2
          className={`text-2xl font-semibold mb-3 
            ${darkMode ? "text-blue-300" : "text-[#0d47a1]"}
          `}
        >
          🔹 Example 1: Fluid Responsive Image
        </h2>

        <p className="text-lg mb-4">The simplest way to make an image responsive is to use CSS:</p>

        <pre
          className={`p-5 rounded-lg mb-6 overflow-x-auto transition-all duration-300
            ${darkMode ? "bg-gray-800 text-pink-300 border border-gray-700" : "bg-gray-100 text-[#d63384]"}
          `}
        >
{`<img src="nature.jpg" alt="Nature" style="width:100%; height:auto;">`}
        </pre>

        <div className="flex justify-center mb-8">
          <img
            src="https://via.placeholder.com/800x400.png?text=Responsive+Image"
            alt="Responsive Example"
            className={`w-full max-w-3xl rounded-lg shadow-md 
              ${darkMode ? "border border-gray-700" : "border border-gray-300"}
            `}
          />
        </div>

        <p className="text-lg mb-6">
          <strong>width:100%</strong> makes the image adapt to its container, while
          <strong> height:auto</strong> preserves aspect ratio.
        </p>

        <hr className={`${darkMode ? "border-gray-600" : "border-gray-300"} my-8`} />

        {/* Example 2 */}
        <h2
          className={`text-2xl font-semibold mb-3 
            ${darkMode ? "text-blue-300" : "text-[#0d47a1]"}
          `}
        >
          🔹 Example 2: Using <code>srcset</code> and <code>sizes</code>
        </h2>

        <p className="text-lg mb-4">
          The <strong>srcset</strong> attribute lets browsers choose the best image version based on screen width.
        </p>

        <pre
          className={`p-5 rounded-lg mb-6 overflow-x-auto transition-all duration-300
            ${darkMode ? "bg-gray-800 text-pink-300 border border-gray-700" : "bg-gray-100 text-[#d63384]"}
          `}
        >
{`<img 
  src="img-medium.jpg"
  srcset="
    img-small.jpg 480w,
    img-medium.jpg 768w,
    img-large.jpg 1200w
  "
  sizes="
    (max-width: 600px) 480px,
    (max-width: 900px) 768px,
    1200px
  "
  alt="Responsive Nature View">`}
        </pre>

        <div className="flex justify-center mb-8">
          <img
            src="https://via.placeholder.com/1200x600.png?text=Responsive+Demo"
            srcSet="
              https://via.placeholder.com/480x240.png?text=Small+Image 480w,
              https://via.placeholder.com/768x384.png?text=Medium+Image 768w,
              https://via.placeholder.com/1200x600.png?text=Large+Image 1200w
            "
            sizes="(max-width: 600px) 480px, (max-width: 900px) 768px, 1200px"
            alt="Responsive example with srcset"
            className={`w-full max-w-3xl rounded-lg shadow-md 
              ${darkMode ? "border border-gray-700" : "border border-gray-300"}
            `}
          />
        </div>

        <hr className={`${darkMode ? "border-gray-600" : "border-gray-300"} my-8`} />

        {/* Example 3 */}
        <h2
          className={`text-2xl font-semibold mb-3 
            ${darkMode ? "text-blue-300" : "text-[#0d47a1]"}
          `}
        >
          🔹 Example 3: Using <code>&lt;picture&gt;</code> Element
        </h2>

        <p className="text-lg mb-4">
          The <strong>&lt;picture&gt;</strong> element provides full control for different images by device width.
        </p>

        <pre
          className={`p-5 rounded-lg mb-6 overflow-x-auto 
            ${darkMode ? "bg-gray-800 text-pink-300 border border-gray-700" : "bg-gray-100 text-[#d63384]"}
          `}
        >
{`<picture>
  <source media="(max-width: 600px)" srcset="small.jpg">
  <source media="(max-width: 1000px)" srcset="medium.jpg">
  <img src="large.jpg" alt="Mountain View">
</picture>`}
        </pre>

        <div className="flex justify-center mb-8">
          <picture>
            <source
              media="(max-width: 600px)"
              srcSet="https://via.placeholder.com/400x200.png?text=Small"
            />
            <source
              media="(max-width: 1000px)"
              srcSet="https://via.placeholder.com/700x350.png?text=Medium"
            />
            <img
              src="https://via.placeholder.com/1000x500.png?text=Large"
              alt="Responsive Picture Example"
              className={`w-full max-w-3xl rounded-lg shadow-md 
                ${darkMode ? "border border-gray-700" : "border border-gray-300"}
              `}
            />
          </picture>
        </div>

        <p className="text-lg mb-6">
          The browser checks <strong>media queries</strong> and selects the first matching source.
        </p>

        <hr className={`${darkMode ? "border-gray-600" : "border-gray-300"} my-8`} />

        {/* Comparison Table */}
        <h2
          className={`text-2xl font-semibold mb-3 
            ${darkMode ? "text-blue-300" : "text-[#0d47a1]"}
          `}
        >
          📊 Comparison Table
        </h2>

        <table
          className={`w-full border-collapse text-center text-sm sm:text-base mb-8 transition-all
            ${darkMode ? "border border-gray-700" : "border border-gray-300"}
          `}
        >
          <thead className={`${darkMode ? "bg-blue-600 text-white" : "bg-[#1a5276] text-white"}`}>
            <tr>
              <th className="border p-2">Method</th>
              <th className="border p-2">Description</th>
              <th className="border p-2">Best For</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border p-2">CSS width:100%</td>
              <td className="border p-2">Scales image fluidly</td>
              <td className="border p-2">Simple layouts</td>
            </tr>
            <tr>
              <td className="border p-2">srcset + sizes</td>
              <td className="border p-2">Loads best image size</td>
              <td className="border p-2">Improving resolution</td>
            </tr>
            <tr>
              <td className="border p-2">&lt;picture&gt;</td>
              <td className="border p-2">Different images or formats</td>
              <td className="border p-2">Art direction</td>
            </tr>
          </tbody>
        </table>

        <hr className={`${darkMode ? "border-gray-600" : "border-gray-300"} my-8`} />

        {/* Best Practices */}
        <h2
          className={`text-2xl font-semibold mb-3 
            ${darkMode ? "text-blue-300" : "text-[#0d47a1]"}
          `}
        >
          💡 Best Practices for Responsive Images
        </h2>

        <ul className="list-disc list-inside text-lg ml-4 mb-6">
          <li>Always include descriptive <strong>alt text</strong>.</li>
          <li>Use modern formats like WebP & AVIF.</li>
          <li>Optimize image size for faster loading.</li>
          <li>Use <strong>srcset</strong> for resolution switching.</li>
          <li>Use <strong>&lt;picture&gt;</strong> for layout-specific images.</li>
        </ul>

        <hr className={`${darkMode ? "border-gray-600" : "border-gray-300"} my-8`} />

        {/* Summary */}
        <h2
          className={`text-2xl font-semibold mb-3 
            ${darkMode ? "text-blue-300" : "text-[#0d47a1]"}
          `}
        >
          📋 Summary
        </h2>

        <ul className="list-disc list-inside text-lg ml-4 mb-6">
          <li>Responsive images improve speed and user experience.</li>
          <li>Use CSS, srcset, and picture based on requirements.</li>
          <li>Always test layout on multiple screen sizes.</li>
        </ul>

        {/* Footer */}
        <footer
          className={`text-center text-sm mt-10 transition-all
            ${darkMode ? "text-gray-400" : "text-gray-600"}
          `}
        >
          <p>
            <strong className="text-blue-600">Author:</strong> Bhupendra Singh
            <br />
            <strong className="text-blue-600">Upload Date:</strong> November 2025
          </p>
        </footer>
      </div>
    </div>
  );
};

export default ResponsiveImages;
