import React, { useContext } from "react";
import { ThemeContext } from "../../../../contexts/ThemeContext";

const EventObject = () => {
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
        {/* Main Heading */}
        <h1 className="text-3xl sm:text-4xl font-bold text-center text-[#1a5276] mb-6">
          📘 Event Object in JavaScript
        </h1>

        {/* Definition */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold text-[#1a5276] mb-3">🔹 Definition</h2>
          <p className="text-lg mb-4">
            The <strong className="text-blue-500">Event Object</strong> is automatically
            created by the browser whenever an interaction occurs, such as a 
            click, keypress, or mouse movement. It contains detailed information
            about what happened and which element triggered the event.
          </p>
        </section>

        <hr className="border-gray-300 my-8" />

        {/* Syntax */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold text-[#1a5276] mb-3">🔹 Syntax</h2>
          <pre
            className={`rounded-lg p-4 overflow-x-auto mb-6 ${
              darkMode
                ? "bg-gray-900 text-green-400"
                : "bg-gray-100 text-[#d63384] border-l-4 border-[#1a5276]"
            }`}
          >
{`element.addEventListener("eventType", function(event) {
  console.log(event.type);
  console.log(event.target);
});`}
          </pre>
        </section>

        <hr className="border-gray-300 my-8" />

        {/* Common Properties */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold text-[#1a5276] mb-3">🔹 Common Properties</h2>
          <ul className="list-disc list-inside ml-4 mb-6 text-lg">
            <li><strong>type</strong> – Type of event (click, keypress, etc.)</li>
            <li><strong>target</strong> – Element that triggered the event</li>
            <li><strong>currentTarget</strong> – Listener attached element</li>
            <li><strong>clientX / clientY</strong> – Mouse position</li>
            <li><strong>key</strong> – Key pressed during keyboard events</li>
            <li><strong>preventDefault()</strong> – Stops default action</li>
            <li><strong>stopPropagation()</strong> – Stops event bubbling</li>
          </ul>
        </section>

        <hr className="border-gray-300 my-8" />

        {/* Mouse Events */}
        <section className="mb-10">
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
document.getElementById("btn").addEventListener("click", function(event) {
  console.log("Event Type:", event.type);
  console.log("Triggered By:", event.target.tagName);
});
</script>`}
          </pre>
        </section>

        <hr className="border-gray-300 my-8" />

        {/* Keyboard Events */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold text-[#1a5276] mb-3">⌨️ Keyboard Event Example</h2>
          <pre
            className={`rounded-lg p-4 overflow-x-auto mb-6 ${
              darkMode
                ? "bg-gray-900 text-green-400"
                : "bg-gray-100 text-[#d63384] border-l-4 border-[#1a5276]"
            }`}
          >
{`<input type="text" id="inputBox" placeholder="Type...">

<script>
document.getElementById("inputBox").addEventListener("keydown", function(event) {
  console.log("Key pressed:", event.key);
});
</script>`}
          </pre>
        </section>

        <hr className="border-gray-300 my-8" />

        {/* Conclusion */}
        <section>
          <h2 className="text-2xl font-semibold text-[#1a5276] mb-3">🔹 Conclusion</h2>
          <p className="text-lg">
            The <strong className="text-blue-500">event object</strong> gives developers 
            complete control over user interaction — making modern websites dynamic,
            interactive, and user-friendly.
          </p>
        </section>

        {/* Footer */}
        <footer className="text-center text-gray-400 text-sm mt-10">
          <p>
            <strong className="text-blue-500">Author:</strong> Bhupendra Singh <br />
            <strong className="text-blue-500">Upload Date:</strong> October 2025
          </p>
        </footer>

      </div>
    </div>
  );
};

export default EventObject;
