import React from "react";

const FiguresAndCaptions = () => {
  return (
    <div className="min-h-screen w-full bg-[#f5f7fa] text-[#222] py-10 px-4 sm:px-8">
      <div className="w-full bg-white shadow-lg rounded-none p-8 sm:p-10 border-t-4 border-[#1a5276]">
        {/* Title */}
        <h1 className="text-4xl font-bold text-center text-[#1a5276] mb-8">
          🖼️ HTML — Figures & Captions
        </h1>

        {/* Introduction */}
        <p className="text-lg mb-4">
          The <strong className="text-blue-600">&lt;figure&gt;</strong> and{" "}
          <strong className="text-blue-600">&lt;figcaption&gt;</strong> elements
          are semantic HTML tags used to **group images, illustrations,
          diagrams, videos, or code snippets** together with a caption that
          describes them.
        </p>

        <p className="text-lg mb-6">
          They help in creating self-contained media sections that improve{" "}
          <strong>readability</strong>, <strong>accessibility</strong>, and{" "}
          <strong>SEO</strong>.
        </p>

        <hr className="border-gray-300 my-8" />

        {/* What are Figures */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🔹 What is &lt;figure&gt; ?
        </h2>
        <p className="text-lg mb-4">
          The <strong>&lt;figure&gt;</strong> tag represents **self-contained
          content** — like an image, diagram, or chart — that is often
          referenced in the main content.
        </p>

        <ul className="list-disc list-inside text-lg ml-4 mb-6">
          <li>It can contain images, diagrams, videos, code blocks, etc.</li>
          <li>Usually accompanied by a <strong>&lt;figcaption&gt;</strong> for
            description.</li>
          <li>It can appear anywhere in the document, even outside the main
            flow of text.</li>
        </ul>

        <hr className="border-gray-300 my-8" />

        {/* What is Figcaption */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🔹 What is &lt;figcaption&gt; ?
        </h2>
        <p className="text-lg mb-4">
          The <strong>&lt;figcaption&gt;</strong> tag provides a **caption** or
          description for the content inside the figure. It’s optional but
          recommended.
        </p>

        <ul className="list-disc list-inside text-lg ml-4 mb-6">
          <li>It must be the **first or last child** of the &lt;figure&gt;.</li>
          <li>Used to label or describe the content of the figure.</li>
        </ul>

        <hr className="border-gray-300 my-8" />

        {/* Example */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🔹 Example — Image with Caption
        </h2>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded-lg mb-6 overflow-x-auto">
{`<figure>
  <img src="mountain.jpg" alt="Beautiful mountain view" width="400">
  <figcaption>Figure 1: A beautiful mountain landscape.</figcaption>
</figure>`}
        </pre>

        {/* Live Demo */}
        <div className="bg-[#eef5ff] border border-[#1a5276] p-6 rounded-lg mb-8 text-center">
          <figure>
            <img
              src="https://via.placeholder.com/400x250.png?text=Mountain+View"
              alt="Mountain Landscape"
              className="mx-auto rounded-lg shadow-md border border-gray-300 mb-2"
            />
            <figcaption className="text-gray-700 text-sm italic">
              Figure 1: A beautiful mountain landscape.
            </figcaption>
          </figure>
        </div>

        <p className="text-lg mb-6">
          The caption clearly explains the image, improving accessibility for
          visually impaired users and giving search engines context about the
          image.
        </p>

        <hr className="border-gray-300 my-8" />

        {/* Multiple Media Example */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🔹 Example — Video / Code Snippet as Figure
        </h2>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded-lg mb-6 overflow-x-auto">
{`<figure>
  <video width="400" controls>
    <source src="demo.mp4" type="video/mp4">
  </video>
  <figcaption>Figure 2: Demo video of the Smart Health System.</figcaption>
</figure>`}
        </pre>

        <div className="bg-[#eef5ff] border border-[#1a5276] p-6 rounded-lg mb-8 text-center">
          <figure>
            <video
              width="400"
              controls
              className="mx-auto rounded-lg shadow-md border border-gray-300 mb-2"
            >
              <source
                src="https://www.w3schools.com/html/mov_bbb.mp4"
                type="video/mp4"
              />
              Your browser does not support video.
            </video>
            <figcaption className="text-gray-700 text-sm italic">
              Figure 2: A short demo video embedded inside a figure element.
            </figcaption>
          </figure>
        </div>

        <hr className="border-gray-300 my-8" />

        {/* Comparison */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🔹 Comparison — With & Without Figure
        </h2>

        <table className="w-full border-collapse border border-gray-300 text-center text-sm sm:text-base mb-8">
          <thead className="bg-[#1a5276] text-white">
            <tr>
              <th className="border border-gray-300 p-2">Without &lt;figure&gt;</th>
              <th className="border border-gray-300 p-2">With &lt;figure&gt;</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border p-2">
                Just an image and a paragraph — no connection between them.
              </td>
              <td className="border p-2">
                Image and caption grouped together semantically.
              </td>
            </tr>
            <tr>
              <td className="border p-2">Harder for screen readers to interpret.</td>
              <td className="border p-2">
                Easier for assistive tech and SEO to understand.
              </td>
            </tr>
            <tr>
              <td className="border p-2">Poor document structure.</td>
              <td className="border p-2">Improved accessibility and structure.</td>
            </tr>
          </tbody>
        </table>

        <hr className="border-gray-300 my-8" />

        {/* Benefits */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🌟 Benefits of Using &lt;figure&gt; and &lt;figcaption&gt;
        </h2>
        <ul className="list-disc list-inside ml-4 mb-6 text-lg">
          <li>✅ Provides context and description for media content.</li>
          <li>✅ Improves SEO by helping search engines understand visuals.</li>
          <li>✅ Enhances accessibility for screen readers.</li>
          <li>✅ Keeps related content semantically grouped.</li>
          <li>✅ Ideal for images, charts, videos, and diagrams.</li>
        </ul>

        <hr className="border-gray-300 my-8" />

        {/* Summary */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">📋 Summary</h2>
        <ul className="list-disc list-inside ml-4 mb-6 text-lg">
          <li>
            <strong>&lt;figure&gt;</strong> — wraps visual or self-contained media.
          </li>
          <li>
            <strong>&lt;figcaption&gt;</strong> — provides a text description for the media.
          </li>
          <li>They improve clarity, accessibility, and overall structure of HTML documents.</li>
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

export default FiguresAndCaptions;
