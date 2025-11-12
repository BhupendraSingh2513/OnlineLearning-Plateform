import React from "react";

const MediaEmbedding = () => {
  return (
    <div className="min-h-screen w-full bg-[#f5f7fa] text-[#222] py-10 px-4 sm:px-8">
      <div className="w-full bg-white shadow-lg rounded-none p-8 sm:p-10 border-t-4 border-[#1a5276]">
        {/* Title */}
        <h1 className="text-4xl font-bold text-center text-[#1a5276] mb-8">
          🎥 HTML — Media Embedding
        </h1>

        {/* Intro */}
        <p className="text-lg mb-4">
          HTML allows you to **embed media elements** like images, videos, and
          audio files directly into a webpage. You can also embed external
          content such as maps, YouTube videos, or other webpages using{" "}
          <strong className="text-blue-600">&lt;iframe&gt;</strong>.
        </p>

        <p className="text-lg mb-6">
          These elements make webpages **interactive, engaging, and informative**.
        </p>

        <hr className="border-gray-300 my-8" />

        {/* Section 1: Images */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🖼️ Embedding Images
        </h2>
        <p className="text-lg mb-4">
          The <strong className="text-blue-600">&lt;img&gt;</strong> tag is used
          to embed images in a webpage. It is a **self-closing** tag.
        </p>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded-lg mb-4 overflow-x-auto">
{`<img src="image.jpg" alt="Nature view" width="400" height="250">`}
        </pre>

        <div className="flex justify-center mb-8">
          <img
            src="https://via.placeholder.com/400x250.png?text=Sample+Image"
            alt="Sample"
            className="rounded-lg shadow-md border border-gray-300"
          />
        </div>

        <ul className="list-disc list-inside ml-4 mb-6 text-lg">
          <li><strong>src:</strong> Path or URL of the image file.</li>
          <li><strong>alt:</strong> Text description for accessibility.</li>
          <li><strong>width / height:</strong> Dimensions of the image.</li>
        </ul>

        <hr className="border-gray-300 my-8" />

        {/* Section 2: Audio */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🎵 Embedding Audio
        </h2>
        <p className="text-lg mb-4">
          The <strong className="text-blue-600">&lt;audio&gt;</strong> tag
          embeds sound files. It requires the{" "}
          <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">
            controls
          </code>{" "}
          attribute to show playback controls.
        </p>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded-lg mb-4 overflow-x-auto">
{`<audio controls>
  <source src="audio.mp3" type="audio/mpeg">
  Your browser does not support the audio tag.
</audio>`}
        </pre>

        <div className="flex justify-center mb-8">
          <audio controls className="w-full sm:w-1/2">
            <source
              src="https://www.w3schools.com/html/horse.mp3"
              type="audio/mpeg"
            />
            Your browser does not support the audio tag.
          </audio>
        </div>

        <ul className="list-disc list-inside ml-4 mb-6 text-lg">
          <li>
            <strong>controls:</strong> Displays play/pause buttons.
          </li>
          <li>
            <strong>autoplay:</strong> Automatically starts audio (use carefully).
          </li>
          <li>
            <strong>loop:</strong> Repeats the audio continuously.
          </li>
        </ul>

        <hr className="border-gray-300 my-8" />

        {/* Section 3: Video */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🎬 Embedding Video
        </h2>
        <p className="text-lg mb-4">
          The <strong className="text-blue-600">&lt;video&gt;</strong> tag
          embeds video files and supports multiple formats like MP4, WebM, and Ogg.
        </p>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded-lg mb-4 overflow-x-auto">
{`<video width="500" height="300" controls>
  <source src="video.mp4" type="video/mp4">
  Your browser does not support the video tag.
</video>`}
        </pre>

        <div className="flex justify-center mb-8">
          <video
            width="500"
            height="300"
            controls
            className="rounded-lg shadow-md border border-gray-300"
          >
            <source
              src="https://www.w3schools.com/html/mov_bbb.mp4"
              type="video/mp4"
            />
            Your browser does not support the video tag.
          </video>
        </div>

        <ul className="list-disc list-inside ml-4 mb-6 text-lg">
          <li><strong>controls:</strong> Adds video controls (play, pause, volume).</li>
          <li><strong>poster:</strong> Displays an image before playback.</li>
          <li><strong>autoplay:</strong> Starts video automatically (muted recommended).</li>
          <li><strong>loop:</strong> Repeats the video.</li>
        </ul>

        <hr className="border-gray-300 my-8" />

        {/* Section 4: Iframe */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🌐 Embedding External Media (iframe)
        </h2>
        <p className="text-lg mb-4">
          The <strong className="text-blue-600">&lt;iframe&gt;</strong> tag
          embeds another webpage or external media, such as YouTube videos, Google
          Maps, or PDFs, inside your webpage.
        </p>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded-lg mb-4 overflow-x-auto">
{`<iframe width="560" height="315"
  src="https://www.youtube.com/embed/dQw4w9WgXcQ"
  title="YouTube video player"
  frameborder="0"
  allowfullscreen>
</iframe>`}
        </pre>

        <div className="flex justify-center mb-8">
          <iframe
            width="560"
            height="315"
            src="https://www.youtube.com/embed/tgbNymZ7vqY"
            title="YouTube video"
            frameBorder="0"
            allowFullScreen
            className="rounded-lg shadow-md border border-gray-300"
          ></iframe>
        </div>

        <ul className="list-disc list-inside ml-4 mb-6 text-lg">
          <li>
            <strong>src:</strong> URL of the page or media to embed.
          </li>
          <li>
            <strong>allowfullscreen:</strong> Allows fullscreen mode for videos.
          </li>
          <li>
            Commonly used for: YouTube, Google Maps, PDFs, and embedded apps.
          </li>
        </ul>

        <hr className="border-gray-300 my-8" />

        {/* Table Comparison */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          📊 Comparison Table
        </h2>

        <table className="w-full border-collapse border border-gray-300 text-center text-sm sm:text-base mb-8">
          <thead className="bg-[#1a5276] text-white">
            <tr>
              <th className="border border-gray-300 p-2">Tag</th>
              <th className="border border-gray-300 p-2">Purpose</th>
              <th className="border border-gray-300 p-2">Common Attributes</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border p-2">&lt;img&gt;</td>
              <td className="border p-2">Embeds images</td>
              <td className="border p-2">src, alt, width, height</td>
            </tr>
            <tr>
              <td className="border p-2">&lt;audio&gt;</td>
              <td className="border p-2">Embeds sound files</td>
              <td className="border p-2">controls, autoplay, loop</td>
            </tr>
            <tr>
              <td className="border p-2">&lt;video&gt;</td>
              <td className="border p-2">Embeds video files</td>
              <td className="border p-2">controls, autoplay, poster</td>
            </tr>
            <tr>
              <td className="border p-2">&lt;iframe&gt;</td>
              <td className="border p-2">Embeds external webpages or media</td>
              <td className="border p-2">src, width, height, allowfullscreen</td>
            </tr>
          </tbody>
        </table>

        <hr className="border-gray-300 my-8" />

        {/* Summary */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">📋 Summary</h2>
        <ul className="list-disc list-inside ml-4 mb-6 text-lg">
          <li>
            <strong>&lt;img&gt;</strong> — for embedding images.
          </li>
          <li>
            <strong>&lt;audio&gt;</strong> — for embedding sound/music files.
          </li>
          <li>
            <strong>&lt;video&gt;</strong> — for embedding video clips.
          </li>
          <li>
            <strong>&lt;iframe&gt;</strong> — for embedding external media or webpages.
          </li>
        </ul>

        <p className="text-lg mb-4">
          These media tags make your web pages more **engaging, visual, and
          interactive** — essential for modern web design.
        </p>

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

export default MediaEmbedding;
