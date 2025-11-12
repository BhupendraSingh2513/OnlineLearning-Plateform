import React from "react";
import dom from "../../../../../src/assets/DOM.jpg";

const DOM1 = () => {
  return (
    <div className="min-h-screen w-full bg-[#f5f7fa] text-[#222] py-10 px-6">
      <div className="w-full bg-white shadow-lg rounded-none sm:rounded-xl p-10 sm:p-12 border-t-4 border-[#1a5276]">
        {/* Main Title */}
        <h1 className="text-3xl sm:text-4xl font-bold text-center text-[#1a5276] mb-6">
          📘 DOM (Document Object Model) in JavaScript
        </h1>

        {/* What is DOM Section */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
            🔹 What is DOM?
          </h2>
          <p className="text-lg mb-4">
            The <strong className="text-blue-600">Document Object Model (DOM)</strong> is a
            programming interface for web documents. It represents the structure
            of an HTML page as a <strong className="text-blue-600">tree-like model</strong>.
          </p>
          <p className="text-lg mb-4">
            It provides a way for <strong className="text-blue-600">JavaScript</strong> to
            interact with <strong className="text-blue-600">HTML</strong> and{" "}
            <strong className="text-blue-600">CSS</strong>.
          </p>

          {/* Code Example */}
          <pre className="bg-gray-100 border-l-4 border-[#1a5276] p-4 rounded-xl text-sm sm:text-base overflow-x-auto my-6">
            <code>
{`<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Document</title>
</head>
<body>
  <div>
    <h1></h1>
    <p></p>
  </div>
  <script></script>
</body>
</html>`}
            </code>
          </pre>

          {/* Image */}
          <img
            src={dom}
            alt="DOM Structure"
            className="rounded-xl mx-auto my-6 shadow-xl w-full sm:w-4/5"
          />

          <p className="text-lg mb-6 text-center">
            <strong className="text-blue-600 underline">
              The DOM is used to access and modify elements of a web page
              dynamically using JavaScript.
            </strong>
          </p>

          <p className="text-lg mb-4">
            JavaScript can use the DOM to perform various tasks, such as:
          </p>
          <ul className="list-disc list-inside ml-4 mb-6 text-lg">
            <li>Accessing and modifying HTML elements and their attributes</li>
            <li>Changing element content (text, images, etc.)</li>
            <li>Adding or removing elements from the document</li>
            <li>Handling user interactions like clicks and form submissions</li>
            <li>Modifying CSS styles dynamically</li>
          </ul>
        </section>

        <hr className="border-gray-300 my-8" />

        {/* Window Object Section */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
            🔹 Window Object
          </h2>
          <p className="text-lg mb-4">
            The <strong className="text-blue-600">window</strong> is the global object in a
            web browser environment. Everything in browser-based JavaScript runs
            inside the window object.
          </p>

          <h3 className="text-xl font-semibold text-[#1b4f72] mb-2">
            Common Window Properties and Methods
          </h3>

          <ul className="list-disc list-inside ml-4 mb-6 text-lg">
            <li>
              Alert box –{" "}
              <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">
                window.alert("Alert!")
              </code>
            </li>
            <li>
              Confirm box –{" "}
              <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">
                window.confirm("Are you sure?")
              </code>
            </li>
            <li>
              Prompt box –{" "}
              <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">
                window.prompt("Enter your name")
              </code>
            </li>
            <li>
              Set Timeout –{" "}
              <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">
                window.setTimeout(fn, timeInMs)
              </code>
            </li>
            <li>
              Set Interval –{" "}
              <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">
                window.setInterval(fn, timeInMs)
              </code>
            </li>
            <li>
              Open New Window –{" "}
              <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">
                window.open("URL")
              </code>
            </li>
            <li>
              Page Info –{" "}
              <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">
                window.location.href
              </code>
            </li>
            <li>
              Console Log –{" "}
              <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">
                window.console.log("Hello AI")
              </code>
            </li>
          </ul>
        </section>

        <hr className="border-gray-300 my-8" />

        {/* Document Object Section */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
            🔹 Document Object
          </h2>
          <p className="text-lg mb-4">
            The <strong className="text-blue-600">document</strong> object represents the
            webpage loaded in the browser. It is the main interface to access and
            manipulate webpage content.
          </p>

          <ul className="list-disc list-inside ml-4 mb-6 text-lg">
            <li>
              <strong className="text-blue-600">document</strong> = The entire HTML page that
              JavaScript can read, modify, or control.
            </li>
            <li>
              <strong className="text-blue-600">window.document</strong> = The webpage inside
              the browser window.
            </li>
          </ul>

          <h3 className="text-xl font-semibold text-[#1b4f72] mb-2">
            Common Document Operations
          </h3>

          <ul className="list-disc list-inside ml-4 mb-6 text-lg">
            <li>Get element by ID</li>
            <li>Get elements by class name</li>
            <li>Get elements by tag name</li>
            <li>Query Selector</li>
            <li>Query Selector All</li>
            <li>Change Text / HTML / Style</li>
            <li>Create or Append new elements</li>
          </ul>

          <h3 className="text-xl font-semibold text-[#1b4f72] mb-2">Example:</h3>
          <pre className="bg-gray-100 border-l-4 border-[#1a5276] p-4 rounded-xl text-sm sm:text-base overflow-x-auto shadow-md">
            <code>{`<body>
  <h2 id="msg">Hello!</h2>

  <script>
    let text = document.getElementById("msg");
    text.innerText = "Text Changed";
    text.style.color = "red";
  </script>
</body>`}</code>
          </pre>
        </section>

        <hr className="border-gray-300 my-8" />

        {/* Footer */}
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

export default DOM1;
