import React from "react";

const HTMLIntroduction = () => {
  return (
    <div className="min-h-screen w-full bg-[#f5f7fa] text-[#222] py-10 px-6">
      <div className="w-full bg-white shadow-lg rounded-none sm:rounded-xl p-10 sm:p-12 border-t-4 border-[#1a5276]">
        <h1 className="text-3xl sm:text-4xl font-bold text-center text-[#1a5276] mb-6">
          🌐 Introduction to HTML (HyperText Markup Language)
        </h1>

        <p className="text-lg mb-4">
          <strong className="text-blue-600">HTML (HyperText Markup Language)</strong> is the standard language used to create and structure content on the web. It forms the <strong className="text-blue-600">backbone of every website</strong>, defining the structure and layout of text, images, videos, and links.
        </p>

        <p className="text-lg mb-8">
          HTML works alongside <strong className="text-blue-600">CSS</strong> and <strong className="text-blue-600">JavaScript</strong> to create complete and interactive web experiences — where HTML provides structure 🧱, CSS adds style 🎨, and JavaScript brings interactivity ⚡.
        </p>

        <hr className="border-gray-300 my-8" />

        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🔹 Basic Structure of an HTML Document
        </h2>
        <p className="text-lg mb-4">
          Every HTML document starts with a basic structure that tells the browser how to interpret and display the content.
        </p>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded-lg mb-6 overflow-x-auto">
{`<!DOCTYPE html>
<html>
  <head>
    <title>My First Web Page</title>
  </head>
  <body>
    <h1>Welcome to My Website!</h1>
    <p>This is my first web page.</p>
  </body>
</html>`}
        </pre>

        <ul className="list-disc list-inside ml-4 mb-6 text-lg">
          <li>
            <strong className="text-blue-600">&lt;!DOCTYPE html&gt;</strong> – Defines the document type (HTML5).
          </li>
          <li>
            <strong className="text-blue-600">&lt;html&gt;</strong> – Root element containing all HTML content.
          </li>
          <li>
            <strong className="text-blue-600">&lt;head&gt;</strong> – Contains metadata, title, and linked files.
          </li>
          <li>
            <strong className="text-blue-600">&lt;body&gt;</strong> – Contains visible content like text, images, and links.
          </li>
        </ul>

        <hr className="border-gray-300 my-8" />

        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🔹 Common HTML Tags
        </h2>
        <p className="text-lg mb-4">
          HTML uses <strong className="text-blue-600">tags</strong> to structure and define elements on a web page. Each tag typically has an opening and closing pair.
        </p>

        <table className="w-full border-collapse border border-gray-300 text-center text-sm sm:text-base mb-6">
          <thead className="bg-[#1a5276] text-white">
            <tr>
              <th className="border border-gray-300 p-2">Tag</th>
              <th className="border border-gray-300 p-2">Description</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border p-2">&lt;h1&gt;–&lt;h6&gt;</td>
              <td className="border p-2">Heading tags (h1 is the largest, h6 is the smallest)</td>
            </tr>
            <tr>
              <td className="border p-2">&lt;p&gt;</td>
              <td className="border p-2">Defines a paragraph of text</td>
            </tr>
            <tr>
              <td className="border p-2">&lt;a&gt;</td>
              <td className="border p-2">Creates hyperlinks</td>
            </tr>
            <tr>
              <td className="border p-2">&lt;img&gt;</td>
              <td className="border p-2">Displays an image</td>
            </tr>
            <tr>
              <td className="border p-2">&lt;ul&gt;, &lt;ol&gt;, &lt;li&gt;</td>
              <td className="border p-2">Creates ordered and unordered lists</td>
            </tr>
          </tbody>
        </table>

        <hr className="border-gray-300 my-8" />

        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🔹 Attributes in HTML
        </h2>
        <p className="text-lg mb-4">
          HTML tags can include <strong className="text-blue-600">attributes</strong> that provide additional information about elements.
        </p>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded-lg mb-6 overflow-x-auto">
{`<a href="https://www.example.com" target="_blank">
  Visit Example Website
</a>`}
        </pre>

        <ul className="list-disc list-inside ml-4 mb-6 text-lg">
          <li><strong className="text-blue-600">href</strong> – Specifies the URL for a link.</li>
          <li><strong className="text-blue-600">target="_blank"</strong> – Opens the link in a new tab.</li>
          <li><strong className="text-blue-600">src</strong> – Specifies the source of an image or media file.</li>
          <li><strong className="text-blue-600">alt</strong> – Provides alternate text for an image.</li>
        </ul>

        <hr className="border-gray-300 my-8" />

        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🔹 Importance of HTML
        </h2>
        <p className="text-lg mb-8">
          Without HTML, browsers wouldn’t know how to display text, images, or links. It acts as the foundation of every webpage — providing structure, accessibility, and meaning to web content.
        </p>

        <hr className="border-gray-300 my-8" />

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

export default HTMLIntroduction;
