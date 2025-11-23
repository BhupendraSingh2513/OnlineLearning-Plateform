import React, { useContext } from "react";
import { ThemeContext } from "../../../../contexts/ThemeContext";

const AddEventListener = () => {
  const { darkMode } = useContext(ThemeContext);

  return (
    <div
      className={`min-h-screen w-full py-10 px-6 transition-all duration-300 ${
        darkMode ? "bg-gray-900 text-gray-100" : "bg-[#f5f7fa] text-[#222]"
      }`}
    >
      <div
        className={`w-full shadow-lg rounded-none sm:rounded-xl p-10 sm:p-12 border-t-4 transition-all duration-300 ${
          darkMode
            ? "bg-gray-800 border-[#90caf9]"
            : "bg-white border-[#1a5276]"
        }`}
      >
        <h1 className="text-3xl sm:text-4xl font-bold text-center text-[#1a5276] mb-6">
          📘 DOM Level 2 Event Handler (Modern Method)
        </h1>

        <p className="text-lg mb-6">
          DOM Level 2 Event Handling uses{" "}
          <strong className="text-blue-500">addEventListener()</strong> and{" "}
          <strong className="text-blue-500">removeEventListener()</strong> to
          attach multiple event handlers cleanly without overwriting each other.
        </p>

        <hr className="border-gray-300 my-8" />

        {/* Syntax */}
        <h2 className="text-2xl font-semibold text-[#1a5276] mb-3">📄 Syntax</h2>
        <pre
          className={`rounded-lg p-4 overflow-x-auto mb-6 ${
            darkMode
              ? "bg-gray-900 text-green-400"
              : "bg-gray-100 text-[#d63384] border-l-4 border-[#1a5276]"
          }`}
        >
{`element.addEventListener(event, function, useCapture);
element.removeEventListener(event, function, useCapture);`}
        </pre>

        <hr className="border-gray-300 my-8" />

        {/* Mouse Events */}
        <h2 className="text-2xl font-semibold text-[#1a5276] mb-3">🖱️ Mouse Event Example</h2>
        <pre
          className={`rounded-lg p-4 overflow-x-auto mb-6 ${
            darkMode
              ? "bg-gray-900 text-green-400"
              : "bg-gray-100 text-[#d63384] border-l-4 border-[#1a5276]"
          }`}
        >
{`<button id="btn">Click Me</button>

<script>
  const button = document.getElementById("btn");
  function showMessage() {
    alert("Button clicked!");
  }
  button.addEventListener("click", showMessage);
</script>`}
        </pre>

        <hr className="border-gray-300 my-8" />

        {/* Keyboard Event */}
        <h2 className="text-2xl font-semibold text-[#1a5276] mb-3">⌨️ Keyboard Event Example</h2>
        <pre
          className={`rounded-lg p-4 overflow-x-auto mb-6 ${
            darkMode
              ? "bg-gray-900 text-green-400"
              : "bg-gray-100 text-[#d63384] border-l-4 border-[#1a5276]"
          }`}
        >
{`<input type="text" id="name" placeholder="Type something...">

<script>
  const input = document.getElementById("name");
  input.addEventListener("keydown", function(event) {
    console.log("Key:", event.key);
  });
</script>`}
        </pre>

        <hr className="border-gray-300 my-8" />

        {/* Removing Event Listener */}
        <h2 className="text-2xl font-semibold text-[#1a5276] mb-3">🧩 Removing Event Listener</h2>
        <pre
          className={`rounded-lg p-4 overflow-x-auto mb-6 ${
            darkMode
              ? "bg-gray-900 text-green-400"
              : "bg-gray-100 text-[#d63384] border-l-4 border-[#1a5276]"
          }`}
        >
{`const btn = document.getElementById("btn");

function removeOnce() {
  alert("Removed after first click!");
  btn.removeEventListener("click", removeOnce);
}

btn.addEventListener("click", removeOnce);`}
        </pre>

        <footer className="text-center text-gray-500 text-sm mt-10">
          <p>
            <strong className="text-blue-500">Author:</strong> Bhupendra Singh <br />
            <strong className="text-blue-500">Upload Date:</strong> October 2025
          </p>
        </footer>
      </div>
    </div>
  );
};

export default AddEventListener;
