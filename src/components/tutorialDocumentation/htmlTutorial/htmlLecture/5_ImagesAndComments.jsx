import React from "react";

const ImagesAndComments = () => {
  return (
    <div className="min-h-screen w-full bg-[#f5f7fa] text-[#222] py-10 px-6">
      <div className="w-full bg-white shadow-lg rounded-none sm:rounded-xl p-10 sm:p-12 border-t-4 border-[#1a5276]">
        {/* Title */}
        <h1 className="text-3xl sm:text-4xl font-bold text-center text-[#1a5276] mb-6">
          🖼️ HTML — Images & Comments
        </h1>

        <p className="text-lg mb-4">
          In this lecture, we’ll learn how to add{" "}
          <strong className="text-blue-600">&lt;img&gt;</strong> tags in HTML and how to use{" "}
          <strong className="text-blue-600">&lt;!-- Comments --&gt;</strong> to
          make code readable and maintainable.
        </p>

        <hr className="border-gray-300 my-8" />

        {/* Section 1: Images */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">🔹 The &lt;img&gt; Tag</h2>
        <p className="text-lg mb-4">
          The <strong className="text-blue-600">&lt;img&gt;</strong> tag is used to insert an image into a webpage. It is a{" "}
          <strong>self-closing tag</strong> and does not need a closing tag.
        </p>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded-lg mb-4 overflow-x-auto">
{`<img src="nature.jpg" alt="Beautiful Nature" width="400" height="300">`}
        </pre>

        <ul className="list-disc list-inside ml-4 mb-6 text-lg">
          <li>
            <strong>src:</strong> Specifies the path (URL or file location) of the image.
          </li>
          <li>
            <strong>alt:</strong> Provides alternate text if the image cannot be displayed.
          </li>
          <li>
            <strong>width & height:</strong> Define the size of the image (in pixels).
          </li>
        </ul>

        <p className="text-lg mb-4">
          Example of displaying a sample image:
        </p>

        <div className="flex justify-center mb-8">
          <img
            src="https://via.placeholder.com/300x200.png?text=Sample+Image"
            alt="Sample Image"
            className="rounded-lg shadow-md border border-gray-300"
          />
        </div>

        <hr className="border-gray-300 my-8" />

        {/* Section 2: Advanced Attributes */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🔹 Image Attributes
        </h2>
        <p className="text-lg mb-4">
          You can use additional attributes in the{" "}
          <strong className="text-blue-600">&lt;img&gt;</strong> tag to improve
          performance and accessibility.
        </p>

        <ul className="list-disc list-inside ml-4 mb-6 text-lg">
          <li>
            <strong>loading="lazy":</strong> Delays loading of images not currently visible on screen.
          </li>
          <li>
            <strong>decoding="async":</strong> Helps browsers decode images asynchronously for faster rendering.
          </li>
          <li>
            <strong>title:</strong> Displays tooltip text when you hover over the image.
          </li>
        </ul>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded-lg mb-4 overflow-x-auto">
{`<img src="photo.jpg" alt="Sunset view" loading="lazy" decoding="async" title="Sunset">`}
        </pre>

        <hr className="border-gray-300 my-8" />

        {/* Section 3: Responsive Images */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🔹 Responsive Images
        </h2>
        <p className="text-lg mb-4">
          Use <strong>srcset</strong> and <strong>sizes</strong> attributes to
          provide multiple image versions for different screen sizes.
        </p>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded-lg mb-4 overflow-x-auto">
{`<img 
  src="image-800.jpg"
  srcset="image-400.jpg 400w, image-800.jpg 800w, image-1200.jpg 1200w"
  sizes="(max-width: 600px) 100vw, 800px"
  alt="Mountain View"
/>`}
        </pre>

        <hr className="border-gray-300 my-8" />

        {/* Section 4: HTML Comments */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          💬 HTML Comments
        </h2>
        <p className="text-lg mb-4">
          Comments in HTML are used to explain code and are ignored by the
          browser. They help in understanding and maintaining code.
        </p>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded-lg mb-4 overflow-x-auto">
{`<!-- This is a comment -->
<!-- Author: Bhupendra Singh -->
<!-- TODO: Replace placeholder image later -->`}
        </pre>

        <ul className="list-disc list-inside ml-4 mb-6 text-lg">
          <li>Use comments for notes or code explanation.</li>
          <li>Comments are not displayed on the webpage.</li>
          <li>Do not include passwords or sensitive data inside comments.</li>
        </ul>

        <hr className="border-gray-300 my-8" />

        {/* Section 5: Summary Table */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          📋 Summary
        </h2>

        <table className="w-full border-collapse border border-gray-300 text-center text-sm sm:text-base mb-8">
          <thead className="bg-[#1a5276] text-white">
            <tr>
              <th className="border border-gray-300 p-2">Tag / Attribute</th>
              <th className="border border-gray-300 p-2">Description</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border p-2">&lt;img&gt;</td>
              <td className="border p-2">Used to display images on a webpage.</td>
            </tr>
            <tr>
              <td className="border p-2">alt</td>
              <td className="border p-2">Alternate text for accessibility.</td>
            </tr>
            <tr>
              <td className="border p-2">srcset / sizes</td>
              <td className="border p-2">Used for responsive images.</td>
            </tr>
            <tr>
              <td className="border p-2">&lt;!-- comment --&gt;</td>
              <td className="border p-2">Used to add notes or remarks in HTML.</td>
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

export default ImagesAndComments;
