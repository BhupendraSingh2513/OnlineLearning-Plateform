import React from "react";

const AddEventListener = () => {
  return (
    <div className="min-h-screen w-full bg-[#f5f7fa] text-[#222] py-10 px-6">
      <div className="w-full bg-white shadow-lg rounded-none sm:rounded-xl p-10 sm:p-12 border-t-4 border-[#1a5276]">
        <h1 className="text-3xl sm:text-4xl font-bold text-center text-[#1a5276] mb-6">
          📘 DOM Level 2 Event Handler (Modern Method)
        </h1>

        {/* Definition */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">📘 Definition</h2>
        <p className="text-lg mb-6">
          DOM Level 2 Event Handling is a <strong className="text-blue-600">modern method</strong> in
          JavaScript that uses <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">addEventListener()</code> and{" "}
          <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">removeEventListener()</code> for event handling. It enables developers to
          attach multiple listeners to the same element without overwriting, allowing for clean, flexible, and modular code.
        </p>

        <hr className="border-gray-300 my-8" />

        {/* Syntax */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">📄 Syntax</h2>
        <pre className="bg-gray-100 border-l-4 border-[#1a5276] p-4 rounded-xl text-sm overflow-x-auto mb-4">
{`element.addEventListener(event, function, useCapture);
element.removeEventListener(event, function, useCapture);`}
        </pre>

        <h3 className="text-xl font-semibold text-[#1a5276] mt-4 mb-2">🔹 Parameters:</h3>
        <ul className="list-disc list-inside ml-4 mb-6 text-lg">
          <li>
            <b>event:</b> The event name (e.g., <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">"click"</code>,{" "}
            <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">"mouseover"</code>).
          </li>
          <li>
            <b>function:</b> The function to execute when the event occurs.
          </li>
          <li>
            <b>useCapture (optional):</b> Boolean — defines capturing or bubbling phase (<code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">false</code> by default).
          </li>
        </ul>

        <hr className="border-gray-300 my-8" />

        {/* Event Types */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">⚙️ Types of DOM Level 2 Event Handling</h2>
        <ol className="list-decimal list-inside ml-4 mb-6 text-lg space-y-1">
          <li><strong className="text-blue-600">Mouse Events</strong> (e.g., click, dblclick, mouseover, mouseout)</li>
          <li><strong className="text-blue-600">Keyboard Events</strong> (e.g., keydown, keyup, keypress)</li>
          <li><strong className="text-blue-600">Form Events</strong> (e.g., submit, change, focus, blur)</li>
          <li><strong className="text-blue-600">Window Events</strong> (e.g., load, resize, scroll)</li>
        </ol>

        <hr className="border-gray-300 my-8" />

        {/* Mouse Events */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">🖱️ 1. Mouse Events</h2>
        <h3 className="text-xl font-semibold text-[#1a5276] mb-2">Example:</h3>
        <pre className="bg-gray-100 border-l-4 border-[#1a5276] p-4 rounded-xl text-sm overflow-x-auto mb-4">
{`<button id="btn">Click Me</button>

<script>
  const button = document.getElementById("btn");

  function showMessage() {
    alert("Button clicked!");
  }

  button.addEventListener("click", showMessage);
</script>`}
        </pre>
        <p className="text-lg mb-6">
          <b>Explanation:</b> The{" "}
          <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">click</code> event is attached using{" "}
          <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">addEventListener()</code>.
        </p>

        <hr className="border-gray-300 my-8" />

        {/* Keyboard Events */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">⌨️ 2. Keyboard Events</h2>
        <h3 className="text-xl font-semibold text-[#1a5276] mb-2">Example:</h3>
        <pre className="bg-gray-100 border-l-4 border-[#1a5276] p-4 rounded-xl text-sm overflow-x-auto mb-4">
{`<input type="text" id="name" placeholder="Type something...">

<script>
  const input = document.getElementById("name");

  input.addEventListener("keydown", function(event) {
    console.log("Key pressed:", event.key);
  });
</script>`}
        </pre>
        <p className="text-lg mb-6">
          <b>Explanation:</b> The{" "}
          <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">keydown</code> event fires when a key is pressed inside the input field.
        </p>

        <hr className="border-gray-300 my-8" />

        {/* Form Events */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">🧾 3. Form Events</h2>
        <h3 className="text-xl font-semibold text-[#1a5276] mb-2">Example:</h3>
        <pre className="bg-gray-100 border-l-4 border-[#1a5276] p-4 rounded-xl text-sm overflow-x-auto mb-4">
{`<form id="myForm">
  <input type="text" placeholder="Enter name">
  <button type="submit">Submit</button>
</form>

<script>
  const form = document.getElementById("myForm");

  form.addEventListener("submit", function(event) {
    event.preventDefault(); // prevents form submission
    alert("Form submitted successfully!");
  });
</script>`}
        </pre>
        <p className="text-lg mb-6">
          <b>Explanation:</b> The{" "}
          <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">submit</code> event is handled without reloading the page by using{" "}
          <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">preventDefault()</code>.
        </p>

        <hr className="border-gray-300 my-8" />

        {/* Window Events */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">🪟 4. Window Events</h2>
        <h3 className="text-xl font-semibold text-[#1a5276] mb-2">Example:</h3>
        <pre className="bg-gray-100 border-l-4 border-[#1a5276] p-4 rounded-xl text-sm overflow-x-auto mb-4">
{`<script>
  window.addEventListener("resize", function() {
    console.log("Window resized. Current width:", window.innerWidth);
  });

  window.addEventListener("load", function() {
    console.log("Page fully loaded!");
  });
</script>`}
        </pre>
        <p className="text-lg mb-6">
          <b>Explanation:</b> The{" "}
          <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">resize</code> event triggers when the window size changes, and{" "}
          <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">load</code> runs when the page finishes loading.
        </p>

        <hr className="border-gray-300 my-8" />

        {/* Removing Event Listeners */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">🧩 Removing Event Listeners</h2>
        <p className="text-lg mb-4">
          You can remove an attached event handler using{" "}
          <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">removeEventListener()</code>.
        </p>
        <pre className="bg-gray-100 border-l-4 border-[#1a5276] p-4 rounded-xl text-sm overflow-x-auto mb-2">
{`<button id="removeBtn">Click Me</button>

<script>
  const removeBtn = document.getElementById("removeBtn");

  function handleClick() {
    alert("Event listener removed after one click!");
    removeBtn.removeEventListener("click", handleClick);
  }

  removeBtn.addEventListener("click", handleClick);
</script>`}
        </pre>

        <hr className="border-gray-300 my-8" />

        {/* Advantages */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">✅ Advantages of Modern Event Handling</h2>
        <ul className="list-disc list-inside ml-4 mb-6 text-lg">
          <li>Allows multiple event handlers on the same element.</li>
          <li>Keeps HTML and JavaScript separate (cleaner code).</li>
          <li>Supports both capturing and bubbling phases.</li>
          <li>Specific event handlers can easily be removed.</li>
        </ul>

        {/* Footer */}
        <footer className="text-center text-gray-600 text-sm mt-10">
          <p>
            <strong className="text-blue-600">Author:</strong> Bhupendra Singh
          </p>
        </footer>
      </div>
    </div>
  );
};

export default AddEventListener;
