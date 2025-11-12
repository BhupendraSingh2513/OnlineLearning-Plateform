import React from "react";

const EventObject = () => {
  return (
    <div className="min-h-screen w-full bg-[#f5f7fa] text-[#222] py-10 px-6">
      <div className="w-full bg-white shadow-lg rounded-none sm:rounded-xl p-10 sm:p-12 border-t-4 border-[#1a5276]">
        
        {/* Main Heading */}
        <h1 className="text-3xl sm:text-4xl font-bold text-center text-[#1a5276] mb-6">
          📘 Event Object in JavaScript
        </h1>

        {/* Definition */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">🔹 Definition</h2>
          <p className="text-lg mb-4">
            The <strong className="text-blue-600">Event Object</strong> in JavaScript represents an event that occurs in the 
            <strong className="text-blue-600"> Document Object Model (DOM)</strong>. Whenever a user clicks a button, presses a key, or moves the mouse, 
            the browser automatically creates an event object that stores detailed information about that specific interaction.
          </p>
        </section>

        <hr className="border-gray-300 my-8" />

        {/* Syntax */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">🔹 Syntax</h2>
          <pre className="bg-gray-100 border-l-4 border-[#1a5276] p-4 rounded-lg text-sm overflow-x-auto mb-4">
{`element.addEventListener("eventType", function(event) {
  // Access event object properties
  console.log(event.type);
  console.log(event.target);
});`}
          </pre>
          <p className="text-lg">
            The <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">event</code> parameter is automatically passed to the event handler by the browser.
          </p>
        </section>

        <hr className="border-gray-300 my-8" />

        {/* Common Properties */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">🔹 Common Properties</h2>
          <ul className="list-disc list-inside ml-4 mb-6 text-lg">
            <li><code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">type</code> – Type of event (e.g., click, keydown).</li>
            <li><code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">target</code> – Element that triggered the event.</li>
            <li><code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">currentTarget</code> – Element the listener is attached to.</li>
            <li><code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">clientX / clientY</code> – Mouse coordinates.</li>
            <li><code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">key</code> – The key pressed (for keyboard events).</li>
            <li><code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">preventDefault()</code> – Cancels default browser action.</li>
            <li><code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">stopPropagation()</code> – Stops event bubbling.</li>
          </ul>
        </section>

        <hr className="border-gray-300 my-8" />

        {/* Mouse Events */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">🔹 1. Mouse Events</h2>
          <p className="text-lg mb-4">
            These are triggered by mouse actions such as clicking, hovering, or moving the pointer.
          </p>
          <pre className="bg-gray-100 border-l-4 border-[#1a5276] p-4 rounded-lg text-sm overflow-x-auto mb-4">
{`// HTML
<button id="btn">Click Me</button>

// JavaScript
document.getElementById("btn").addEventListener("click", function(event) {
  alert("Button clicked!");
  console.log("Event Type:", event.type);
  console.log("Triggered By:", event.target.tagName);
});`}
          </pre>
          <ul className="list-disc list-inside ml-4 text-lg">
            <li><code className="bg-gray-100 text-red-600 px-1 py-0.5 rounded">click</code> – When an element is clicked.</li>
            <li><code className="bg-gray-100 text-red-600 px-1 py-0.5 rounded">dblclick</code> – Double-click event.</li>
            <li><code className="bg-gray-100 text-red-600 px-1 py-0.5 rounded">mouseover</code> – Mouse enters an element.</li>
            <li><code className="bg-gray-100 text-red-600 px-1 py-0.5 rounded">mouseout</code> – Mouse leaves an element.</li>
          </ul>
        </section>

        <hr className="border-gray-300 my-8" />

        {/* Keyboard Events */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">🔹 2. Keyboard Events</h2>
          <p className="text-lg mb-4">Triggered when a user interacts with the keyboard.</p>
          <pre className="bg-gray-100 border-l-4 border-[#1a5276] p-4 rounded-lg text-sm overflow-x-auto mb-4">
{`// HTML
<input type="text" id="inputBox" placeholder="Type something...">

// JavaScript
document.getElementById("inputBox").addEventListener("keydown", function(event) {
  console.log("Key pressed:", event.key);
});`}
          </pre>
          <ul className="list-disc list-inside ml-4 text-lg">
            <li><code className="bg-gray-100 text-red-600 px-1 py-0.5 rounded">keydown</code> – Fires when a key is pressed.</li>
            <li><code className="bg-gray-100 text-red-600 px-1 py-0.5 rounded">keyup</code> – Fires when a key is released.</li>
            <li><code className="bg-gray-100 text-red-600 px-1 py-0.5 rounded">keypress</code> – Fires when a printable key is pressed.</li>
          </ul>
        </section>

        <hr className="border-gray-300 my-8" />

        {/* Form Events */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">🔹 3. Form Events</h2>
          <p className="text-lg mb-4">Triggered when users interact with form elements like submitting or changing input.</p>
          <pre className="bg-gray-100 border-l-4 border-[#1a5276] p-4 rounded-lg text-sm overflow-x-auto mb-4">
{`// HTML
<form id="myForm">
  <input type="text" id="username" placeholder="Enter name">
  <button type="submit">Submit</button>
</form>

// JavaScript
document.getElementById("myForm").addEventListener("submit", function(event) {
  event.preventDefault(); // Stops reload
  console.log("Form submitted by:", event.target.id);
});`}
          </pre>
          <ul className="list-disc list-inside ml-4 text-lg">
            <li><code className="bg-gray-100 text-red-600 px-1 py-0.5 rounded">submit</code> – When a form is submitted.</li>
            <li><code className="bg-gray-100 text-red-600 px-1 py-0.5 rounded">change</code> – When input value changes.</li>
            <li><code className="bg-gray-100 text-red-600 px-1 py-0.5 rounded">focus</code> – Element gains focus.</li>
            <li><code className="bg-gray-100 text-red-600 px-1 py-0.5 rounded">blur</code> – Element loses focus.</li>
          </ul>
        </section>

        <hr className="border-gray-300 my-8" />

        {/* Window Events */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">🔹 4. Window Events</h2>
          <p className="text-lg mb-4">Triggered by browser actions like loading or resizing the window.</p>
          <pre className="bg-gray-100 border-l-4 border-[#1a5276] p-4 rounded-lg text-sm overflow-x-auto mb-4">
{`window.addEventListener("load", function(event) {
  console.log("Page fully loaded!");
});

window.addEventListener("resize", function(event) {
  console.log("Window resized - Width:", window.innerWidth);
});`}
          </pre>
          <ul className="list-disc list-inside ml-4 text-lg">
            <li><code className="bg-gray-100 text-red-600 px-1 py-0.5 rounded">load</code> – When page is fully loaded.</li>
            <li><code className="bg-gray-100 text-red-600 px-1 py-0.5 rounded">resize</code> – When window size changes.</li>
            <li><code className="bg-gray-100 text-red-600 px-1 py-0.5 rounded">scroll</code> – When user scrolls the page.</li>
          </ul>
        </section>

        <hr className="border-gray-300 my-8" />

        {/* Clipboard Events */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">🔹 5. Clipboard Events</h2>
          <p className="text-lg mb-4">Triggered when copying, cutting, or pasting content.</p>
          <pre className="bg-gray-100 border-l-4 border-[#1a5276] p-4 rounded-lg text-sm overflow-x-auto mb-4">
{`document.getElementById("copyBox").addEventListener("copy", function(event) {
  alert("You copied the text!");
});`}
          </pre>
          <ul className="list-disc list-inside ml-4 text-lg">
            <li><code className="bg-gray-100 text-red-600 px-1 py-0.5 rounded">copy</code> – When text is copied.</li>
            <li><code className="bg-gray-100 text-red-600 px-1 py-0.5 rounded">cut</code> – When text is cut.</li>
            <li><code className="bg-gray-100 text-red-600 px-1 py-0.5 rounded">paste</code> – When text is pasted.</li>
          </ul>
        </section>

        <hr className="border-gray-300 my-8" />

        {/* Conclusion */}
        <section>
          <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">🔹 Conclusion</h2>
          <p className="text-lg">
            The <strong className="text-blue-600">Event Object</strong> provides essential information about every event occurring in the DOM.
            It empowers developers to understand event type, target, and context — giving full control over 
            user interactivity in modern web applications.
          </p>
        </section>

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

export default EventObject;
