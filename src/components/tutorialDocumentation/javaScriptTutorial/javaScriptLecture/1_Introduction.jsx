import React from "react";

const Introduction = () => {
  return (
    <div className="min-h-screen w-full bg-[#f5f7fa] text-[#222] py-10 px-6">
      <div className="w-full bg-white shadow-lg rounded-none sm:rounded-xl p-10 sm:p-12 border-t-4 border-[#1a5276]">
        <h1 className="text-3xl sm:text-4xl font-bold text-center text-[#1a5276] mb-6">
        📘 Introduction to JavaScript
      </h1>

      <p className="text-lg mb-4">
        <strong className="text-blue-600">JavaScript</strong> is a versatile programming language primarily used to enhance
        the interactivity and functionality of web pages. It is a{" "}
        <strong className="text-blue-600">client-side scripting language</strong>, meaning it runs directly in the user’s web browser,
        allowing developers to create{" "}
        <strong className="text-blue-600">dynamic content</strong> that responds instantly to user actions — without reloading the page.
      </p>

      <p className="text-lg mb-4">
        JavaScript was{" "}
        <strong className="text-blue-600">created in 1995 by Brendan Eich</strong> while working at Netscape Communications. Initially developed
        in just 10 days, it was first named <em>Mocha</em>, then <em>LiveScript</em>, and finally <em>JavaScript</em>. Despite the name,
        JavaScript is <strong className="text-blue-600">not related to Java</strong>; the name was chosen for marketing purposes due to Java’s
        popularity at the time.
      </p>

      <p className="text-lg mb-8">
        JavaScript is a <strong className="text-blue-600">high-level, interpreted language</strong> that supports multiple programming paradigms —
        including <strong className="text-blue-600">procedural, object-oriented, and functional programming</strong>. Its flexibility and ease of
        use make it suitable for both beginners and experienced developers.
      </p>

      <hr className="border-gray-300 my-8" />

        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">🔹 Interaction with the DOM</h2>
      <p className="text-lg mb-4">
        One of JavaScript’s most powerful features is its ability to manipulate the{" "}
        <strong className="text-blue-600">Document Object Model (DOM)</strong>. The DOM represents the structure of a webpage, allowing JavaScript to:
      </p>

      <ul className="list-disc list-inside ml-4 mb-6 text-lg">
        <li>Dynamically update content and text</li>
        <li>Change styles and attributes in real time</li>
        <li>
          Handle user actions such as{" "}
          <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">click</code>,{" "}
          <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">submit</code>, or{" "}
          <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">keydown</code>
        </li>
        <li>Add or remove elements from the page dynamically</li>
      </ul>

      <p className="text-lg mb-8">
        This DOM manipulation capability makes JavaScript essential for building modern, responsive, and interactive websites.
      </p>

      <hr className="border-gray-300 my-8" />

        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">🔹 JavaScript in Modern Development</h2>
      <p className="text-lg mb-4">
        JavaScript has a vast ecosystem of{" "}
        <strong className="text-blue-600">libraries and frameworks</strong> like{" "}
        <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">React</code>,{" "}
        <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">Angular</code>, and{" "}
        <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">Vue.js</code> that simplify the creation of complex, large-scale web
        applications. With the introduction of{" "}
        <strong className="text-blue-600">Node.js</strong>, JavaScript can also be used for{" "}
        <strong className="text-blue-600">server-side development</strong>, making it possible to build full-stack applications entirely in JavaScript.
      </p>

      <p className="text-lg mb-8">
        JavaScript now powers not just websites, but also mobile apps, desktop software, and even IoT devices — making it one of the
        most widely used programming languages in the world.
      </p>

      <hr className="border-gray-300 my-8" />

        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">🔹 JavaScript vs HTML and CSS</h2>
      <p className="text-lg mb-4">
        HTML, CSS, and JavaScript are the three foundational technologies of web development. Each has its unique role:
      </p>

      <ul className="list-disc list-inside ml-4 mb-6 text-lg">
        <li>
          <strong className="text-blue-600">HTML (HyperText Markup Language):</strong> Defines the <em>structure</em> and <em>content</em> of a webpage — including headings, paragraphs, images, and links.
        </li>
        <li>
          <strong className="text-blue-600">CSS (Cascading Style Sheets):</strong> Controls the <em>appearance</em> and <em>layout</em> of the webpage — including colors, fonts, spacing, and positioning.
        </li>
        <li>
          <strong className="text-blue-600">JavaScript:</strong> Adds <em>interactivity</em> and <em>dynamic behavior</em> to webpages — enabling animations, data updates, and real-time user interactions.
        </li>
      </ul>

      <p className="text-lg mb-8">
        In short: <br />
        <strong className="text-blue-600">HTML</strong> provides the structure 🧱, <br />
        <strong className="text-blue-600">CSS</strong> defines the style 🎨, and <br />
        <strong className="text-blue-600">JavaScript</strong> adds life ⚡.
      </p>

      <hr className="border-gray-300 my-8" />

      <footer className="text-center text-gray-600 text-sm mt-10">
        <p>
          <strong className="text-blue-600">Author:</strong> Bhupendra Singh <br />
          <strong className="text-blue-600">Upload Date:</strong> October 2025
        </p>
      </footer>
      </div>
    </div>
  );
};

export default Introduction;
