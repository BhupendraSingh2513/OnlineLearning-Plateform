import React, { useContext } from "react";
import { ThemeContext } from "../../../../contexts/ThemeContext";

const MediaEmbedding = () => {
  const { darkMode } = useContext(ThemeContext);

  return (
    <div
      className={`min-h-screen w-full py-10 px-4 sm:px-8 transition-all duration-300
      ${darkMode ? "bg-[#0f172a] text-gray-200" : "bg-[#f5f7fa] text-[#222]"}`}
    >
      <div
        className={`w-full shadow-lg rounded-none p-8 sm:p-10 border-t-4 transition-all duration-300
        ${darkMode ? "bg-[#1e293b] border-[#38bdf8]" : "bg-white border-[#1a5276]"}`}
      >
        {/* Title */}
        <h1
          className={`text-4xl font-bold text-center mb-8 
          ${darkMode ? "text-[#38bdf8]" : "text-[#1a5276]"}`}
        >
          🎥 HTML — Media Embedding
        </h1>

        {/* Intro */}
        <p className="text-lg mb-4">
          HTML allows you to <strong>embed media elements</strong> like images, videos, and audio files.
        </p>

        <p className="text-lg mb-6">
          You can also embed external content using{" "}
          <strong className={`${darkMode ? "text-blue-300" : "text-blue-600"}`}>&lt;iframe&gt;</strong>.
        </p>

        <hr className="border-gray-600 my-8" />

        {/* Images Section */}
        <h2
          className={`text-2xl font-semibold mb-3 
          ${darkMode ? "text-blue-300" : "text-[#0d47a1]"}`}
        >
          🖼️ Embedding Images
        </h2>

        <p className="text-lg mb-4">
          The{" "}
          <strong className={`${darkMode ? "text-blue-300" : "text-blue-600"}`}>
            &lt;img&gt;
          </strong>{" "}
          tag is used to display images.
        </p>

        <pre
          className={`p-5 rounded-lg mb-4 overflow-x-auto
          ${darkMode ? "bg-[#0f172a] text-pink-300" : "bg-gray-100 text-[#d63384]"}`}
        >
{`<img src="image.jpg" alt="Nature view" width="400" height="250">`}
        </pre>

        <div className="flex justify-center mb-8">
          <img
            src="https://via.placeholder.com/400x250.png?text=Sample+Image"
            alt="Sample"
            className={`rounded-lg shadow-md border 
            ${darkMode ? "border-gray-600" : "border-gray-300"}`}
          />
        </div>

        <ul className="list-disc list-inside ml-4 mb-6 text-lg">
          <li>src — image path/URL</li>
          <li>alt — alternate text</li>
          <li>width/height — image size</li>
        </ul>

        <hr className="border-gray-600 my-8" />

        {/* Audio */}
        <h2
          className={`text-2xl font-semibold mb-3 
          ${darkMode ? "text-blue-300" : "text-[#0d47a1]"}`}
        >
          🎵 Embedding Audio
        </h2>

        <p className="text-lg mb-4">
          The{" "}
          <strong className={`${darkMode ? "text-blue-300" : "text-blue-600"}`}>
            &lt;audio&gt;
          </strong>{" "}
          tag embeds sound.
        </p>

        <pre
          className={`p-5 rounded-lg mb-4 overflow-x-auto
          ${darkMode ? "bg-[#0f172a] text-pink-300" : "bg-gray-100 text-[#d63384]"}`}
        >
{`<audio controls>
  <source src="audio.mp3" type="audio/mpeg">
</audio>`}
        </pre>

        <div className="flex justify-center mb-8">
          <audio controls className="w-full sm:w-1/2">
            <source
              src="https://www.w3schools.com/html/horse.mp3"
              type="audio/mpeg"
            />
          </audio>
        </div>

        <hr className="border-gray-600 my-8" />

        {/* Video */}
        <h2
          className={`text-2xl font-semibold mb-3 
          ${darkMode ? "text-blue-300" : "text-[#0d47a1]"}`}
        >
          🎬 Embedding Video
        </h2>

        <p className="text-lg mb-4">
          Use{" "}
          <strong className={`${darkMode ? "text-blue-300" : "text-blue-600"}`}>
            &lt;video&gt;
          </strong>{" "}
          to embed video files.
        </p>

        <pre
          className={`p-5 rounded-lg mb-4 overflow-x-auto
          ${darkMode ? "bg-[#0f172a] text-pink-300" : "bg-gray-100 text-[#d63384]"}`}
        >
{`<video width="500" controls>
  <source src="video.mp4" type="video/mp4">
</video>`}
        </pre>

        <div className="flex justify-center mb-8">
          <video
            width="500"
            height="300"
            controls
            className={`rounded-lg shadow-md border 
            ${darkMode ? "border-gray-600" : "border-gray-300"}`}
          >
            <source
              src="https://www.w3schools.com/html/mov_bbb.mp4"
              type="video/mp4"
            />
          </video>
        </div>

        <hr className="border-gray-600 my-8" />

        {/* iFrame */}
        <h2
          className={`text-2xl font-semibold mb-3 
          ${darkMode ? "text-blue-300" : "text-[#0d47a1]"}`}
        >
          🌐 Embedding External Media (iframe)
        </h2>

        <p className="text-lg mb-4">
          The{" "}
          <strong className={`${darkMode ? "text-blue-300" : "text-blue-600"}`}>
            &lt;iframe&gt;
          </strong>{" "}
          tag embeds external webpages or videos.
        </p>

        <pre
          className={`p-5 rounded-lg mb-4 overflow-x-auto
          ${darkMode ? "bg-[#0f172a] text-pink-300" : "bg-gray-100 text-[#d63384]"}`}
        >
{`<iframe width="560" height="315"
  src="https://www.youtube.com/embed/xyz"
  allowfullscreen>
</iframe>`}
        </pre>

        <div className="flex justify-center mb-8">
          <iframe
            width="560"
            height="315"
            src="https://www.youtube.com/embed/tgbNymZ7vqY"
            allowFullScreen
            className={`rounded-lg shadow-md border 
            ${darkMode ? "border-gray-600" : "border-gray-300"}`}
          ></iframe>
        </div>

        <hr className="border-gray-600 my-8" />

        {/* Comparison Table */}
        <h2
          className={`text-2xl font-semibold mb-3 
          ${darkMode ? "text-blue-300" : "text-[#0d47a1]"}`}
        >
          📊 Comparison Table
        </h2>

        <table
          className={`w-full border-collapse text-center text-sm sm:text-base mb-8
          ${darkMode ? "border-gray-600 text-gray-200" : "border-gray-300"}`}
        >
          <thead
            className={`${darkMode ? "bg-[#38bdf8] text-black" : "bg-[#1a5276] text-white"}`}
          >
            <tr>
              <th className="border p-2">Tag</th>
              <th className="border p-2">Purpose</th>
              <th className="border p-2">Attributes</th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td className="border p-2">&lt;img&gt;</td>
              <td className="border p-2">Embeds images</td>
              <td className="border p-2">src, alt, width</td>
            </tr>
            <tr>
              <td className="border p-2">&lt;audio&gt;</td>
              <td className="border p-2">Embeds sound files</td>
              <td className="border p-2">controls, autoplay</td>
            </tr>
            <tr>
              <td className="border p-2">&lt;video&gt;</td>
              <td className="border p-2">Embeds video files</td>
              <td className="border p-2">controls, poster</td>
            </tr>
            <tr>
              <td className="border p-2">&lt;iframe&gt;</td>
              <td className="border p-2">Embeds external content</td>
              <td className="border p-2">src, allowfullscreen</td>
            </tr>
          </tbody>
        </table>

        <hr className="border-gray-600 my-8" />

        {/* Summary */}
        <h2
          className={`text-2xl font-semibold mb-3 
          ${darkMode ? "text-blue-300" : "text-[#0d47a1]"}`}
        >
          📋 Summary
        </h2>

        <ul className="list-disc list-inside ml-4 mb-6 text-lg">
          <li>&lt;img&gt; → Images</li>
          <li>&lt;audio&gt; → Sound</li>
          <li>&lt;video&gt; → Video clips</li>
          <li>&lt;iframe&gt; → External webpages/media</li>
        </ul>

        <p className="text-lg mb-4">
          These elements make webpages more{" "}
          <strong>interactive, visual, and engaging</strong>.
        </p>

        {/* Footer */}
        <footer className="text-center text-gray-400 text-sm mt-10">
          <p>
            <strong className={`${darkMode ? "text-blue-300" : "text-blue-600"}`}>
              Author:
            </strong>{" "}
            Bhupendra Singh <br />
            <strong className={`${darkMode ? "text-blue-300" : "text-blue-600"}`}>
              Upload Date:
            </strong>{" "}
            November 2025
          </p>
        </footer>
      </div>
    </div>
  );
};

export default MediaEmbedding;
