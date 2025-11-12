import React from "react";

const IIFE = () => {
  return (
    <div className="min-h-screen w-full bg-[#f5f7fa] text-[#222] py-10 px-6">
      {/* Content Card */}
      <div className="w-full bg-white shadow-lg rounded-none sm:rounded-xl p-10 sm:p-12 border-t-4 border-[#1a5276]">
        {/* Heading */}
        <h1 className="text-3xl sm:text-4xl font-bold text-center text-[#1a5276] mb-6">
          ⚡ Immediately Invoked Function Expression (IIFE)
        </h1>

        {/* Introduction */}
        <p className="text-lg mb-4">
          An <strong className="text-blue-600">Immediately Invoked Function Expression (IIFE)</strong> is a function that runs{" "}
          <em>immediately</em> after it is defined. It helps in{" "}
          <strong className="text-blue-600">avoiding global scope pollution</strong> and{" "}
          <strong className="text-blue-600">creating a private scope</strong>.
        </p>

        <hr className="border-gray-300 my-8" />

        {/* Syntax */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🔹 Syntax
        </h2>
        <pre className="bg-gray-900 text-gray-100 p-5 rounded-lg shadow-md overflow-x-auto text-sm sm:text-base font-mono mb-8">
          <code>
            (function() {"{"}
            {"\n"} &nbsp;&nbsp;// Code to be executed immediately{"\n"}
            {"}"}());
          </code>
        </pre>

        <hr className="border-gray-300 my-8" />

        {/* Example */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🔹 Example
        </h2>
        <pre className="bg-gray-900 text-gray-100 p-5 rounded-lg shadow-md overflow-x-auto text-sm sm:text-base font-mono mb-8">
          <code>{`(function() {
  console.log("IIFE executed!");
})();`}</code>
        </pre>

        <hr className="border-gray-300 my-8" />

        {/* Use Cases */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🔹 Use Cases
        </h2>
        <ul className="list-disc list-inside ml-4 mb-6 text-lg">
          <li>Creating a private scope</li>
          <li>Initializing variables safely</li>
          <li>Preventing global namespace pollution</li>
        </ul>

        <p className="text-lg mb-8">
          In short, <strong className="text-blue-600">IIFEs</strong> are a simple but powerful way to create isolated code blocks,
          keeping your JavaScript <strong className="text-blue-600">clean and conflict-free</strong>.
        </p>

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

export default IIFE;
