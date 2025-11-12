import React from "react";

const ResponsiveImages = () => {
  return (
    <div className="min-h-screen w-full bg-[#f5f7fa] text-[#222] py-10 px-4 sm:px-8">
      <div className="w-full bg-white shadow-lg rounded-none p-8 sm:p-10 border-t-4 border-[#1a5276]">
        {/* Title */}
        <h1 className="text-4xl font-bold text-center text-[#1a5276] mb-8">
          🖼️ HTML — Responsive Images
        </h1>

        {/* Introduction */}
        <p className="text-lg mb-4">
          In modern web design, images need to look **good on all devices** —
          from small phones 📱 to large desktops 🖥️. This is achieved using
          <strong className="text-blue-600"> responsive images</strong>.
        </p>

        <p className="text-lg mb-6">
          Responsive images automatically **adjust their size, resolution, or even source**
          based on the device’s screen width or pixel density.
        </p>

        <hr className="border-gray-300 my-8" />

        {/* Why Responsive Images */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🌍 Why Use Responsive Images?
        </h2>

        <ul className="list-disc list-inside text-lg ml-4 mb-6">
          <li>✅ Improve page loading time on small devices.</li>
          <li>✅ Save bandwidth by loading smaller images on mobile.</li>
          <li>✅ Deliver sharper images on high-DPI displays.</li>
          <li>✅ Enhance SEO and overall user experience.</li>
        </ul>

        <hr className="border-gray-300 my-8" />

        {/* Example 1: Fluid Responsive Image */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🔹 Example 1: Fluid Responsive Image
        </h2>
        <p className="text-lg mb-4">
          The simplest way to make an image responsive is to use CSS:
        </p>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded-lg mb-6 overflow-x-auto">
{`<img src="nature.jpg" alt="Nature" style="width:100%; height:auto;">`}
        </pre>

        <div className="flex justify-center mb-8">
          <img
            src="https://via.placeholder.com/800x400.png?text=Responsive+Image"
            alt="Responsive Example"
            className="w-full max-w-3xl rounded-lg shadow-md border border-gray-300"
          />
        </div>

        <p className="text-lg mb-6">
          Here, <strong>width: 100%</strong> makes the image adapt to its container width,
          while <strong>height: auto</strong> maintains its aspect ratio.
        </p>

        <hr className="border-gray-300 my-8" />

        {/* Example 2: Srcset and Sizes */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🔹 Example 2: Using <code>srcset</code> and <code>sizes</code>
        </h2>

        <p className="text-lg mb-4">
          The <strong>srcset</strong> attribute lets browsers choose the best
          image size for the user’s screen width automatically.
        </p>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded-lg mb-6 overflow-x-auto">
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

        <p className="text-lg mb-6">
          ✅ The browser loads the **best image** based on screen width:
        </p>

        <ul className="list-disc list-inside text-lg ml-4 mb-6">
          <li>📱 480px image on small screens</li>
          <li>💻 768px image on medium devices</li>
          <li>🖥️ 1200px image on large displays</li>
        </ul>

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
            className="w-full max-w-3xl rounded-lg shadow-md border border-gray-300"
          />
        </div>

        <hr className="border-gray-300 my-8" />

        {/* Example 3: Picture Element */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🔹 Example 3: Using <code>&lt;picture&gt;</code> Element
        </h2>
        <p className="text-lg mb-4">
          The <strong>&lt;picture&gt;</strong> element gives you more control —
          allowing different images or formats for different screen sizes.
        </p>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded-lg mb-6 overflow-x-auto">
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
              className="w-full max-w-3xl rounded-lg shadow-md border border-gray-300"
            />
          </picture>
        </div>

        <p className="text-lg mb-6">
          The browser checks the <strong>media queries</strong> and picks the first
          matching source. It’s great for art direction (showing different crops
          or compositions on different devices).
        </p>

        <hr className="border-gray-300 my-8" />

        {/* Comparison Table */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          📊 Comparison Table
        </h2>

        <table className="w-full border-collapse border border-gray-300 text-center text-sm sm:text-base mb-8">
          <thead className="bg-[#1a5276] text-white">
            <tr>
              <th className="border border-gray-300 p-2">Method</th>
              <th className="border border-gray-300 p-2">Description</th>
              <th className="border border-gray-300 p-2">Best For</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border p-2">CSS width:100%</td>
              <td className="border p-2">Scales image fluidly within container</td>
              <td className="border p-2">Simple responsive layouts</td>
            </tr>
            <tr>
              <td className="border p-2">srcset + sizes</td>
              <td className="border p-2">
                Loads different images based on screen width
              </td>
              <td className="border p-2">Optimizing image resolution</td>
            </tr>
            <tr>
              <td className="border p-2">&lt;picture&gt;</td>
              <td className="border p-2">
                Chooses different sources for art direction
              </td>
              <td className="border p-2">Different image compositions</td>
            </tr>
          </tbody>
        </table>

        <hr className="border-gray-300 my-8" />

        {/* Best Practices */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          💡 Best Practices for Responsive Images
        </h2>
        <ul className="list-disc list-inside text-lg ml-4 mb-6">
          <li>✅ Always include descriptive <strong>alt text</strong>.</li>
          <li>✅ Use appropriate image formats (WebP or AVIF for modern web).</li>
          <li>✅ Optimize image size for faster loading.</li>
          <li>✅ Use <strong>srcset</strong> for resolution switching.</li>
          <li>✅ Use <strong>&lt;picture&gt;</strong> for different image compositions.</li>
        </ul>

        <hr className="border-gray-300 my-8" />

        {/* Summary */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">📋 Summary</h2>
        <ul className="list-disc list-inside text-lg ml-4 mb-6">
          <li>
            Responsive images make websites faster and more visually consistent across devices.
          </li>
          <li>
            Use <strong>CSS</strong>, <strong>srcset</strong>, and <strong>&lt;picture&gt;</strong> based on the need.
          </li>
          <li>Test responsiveness using browser tools or real devices.</li>
        </ul>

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

export default ResponsiveImages;
