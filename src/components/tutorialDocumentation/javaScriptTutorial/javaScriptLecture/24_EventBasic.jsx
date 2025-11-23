import React, { useContext } from "react";
import { ThemeContext } from "../../../../contexts/ThemeContext";

const EventBasic = () => {
  const { darkMode } = useContext(ThemeContext);

  return (
    <div
      className={`min-h-screen w-full py-10 px-6 transition-all duration-300 ${
        darkMode ? "bg-gray-900 text-gray-100" : "bg-[#f5f7fa] text-[#222]"
      }`}
    >
      <div
        className={`w-full shadow-lg rounded-none sm:rounded-xl p-10 sm:p-12 border-t-4 leading-relaxed transition-all duration-300 ${
          darkMode ? "bg-gray-800 border-blue-400" : "bg-white border-[#1a5276]"
        }`}
      >
        <h1
          className={`text-3xl sm:text-4xl font-bold text-center mb-6 ${
            darkMode ? "text-blue-300" : "text-[#1a5276]"
          }`}
        >
          📘 Event Handlers in JavaScript
        </h1>

        <p className="text-lg mb-4">
          <strong className={darkMode ? "text-blue-300" : "text-blue-600"}>
            Event handlers
          </strong>{" "}
          are functions that execute when a specific event occurs in the browser — for example,
          clicking a button, typing in an input, or moving the mouse.
        </p>

        <hr
          className={`my-8 ${
            darkMode ? "border-gray-700" : "border-gray-300"
          }`}
        />

        {/* What is Event */}
        <section>
          <h2
            className={`text-2xl font-semibold mb-3 ${
              darkMode ? "text-blue-300" : "text-[#0d47a1]"
            }`}
          >
            🔹 What is an Event?
          </h2>
          <p className="text-lg mb-4">
            An{" "}
            <strong className={darkMode ? "text-blue-300" : "text-blue-600"}>
              event
            </strong>{" "}
            is an action or occurrence that happens in the system. JavaScript detects the event
            and allows your code to respond to it.
          </p>

          <ul className="list-disc list-inside ml-4 mb-6 text-lg">
            <li>
              <code className="bg-gray-100 dark:bg-gray-700 text-red-600 px-1.5 py-0.5 rounded">
                onclick
              </code>{" "}
              – Triggered when an element is clicked.
            </li>
            <li>
              <code className="bg-gray-100 dark:bg-gray-700 text-red-600 px-1.5 py-0.5 rounded">
                onmouseover
              </code>{" "}
              – Triggered when the mouse hovers over an element.
            </li>
            <li>
              <code className="bg-gray-100 dark:bg-gray-700 text-red-600 px-1.5 py-0.5 rounded">
                onchange
              </code>{" "}
              – Triggered when an input value changes.
            </li>
            <li>
              <code className="bg-gray-100 dark:bg-gray-700 text-red-600 px-1.5 py-0.5 rounded">
                onkeydown
              </code>{" "}
              – Triggered when a key is pressed.
            </li>
            <li>
              <code className="bg-gray-100 dark:bg-gray-700 text-red-600 px-1.5 py-0.5 rounded">
                onload
              </code>{" "}
              – Triggered when a page or image loads.
            </li>
          </ul>
        </section>

        <hr
          className={`my-8 ${
            darkMode ? "border-gray-700" : "border-gray-300"
          }`}
        />

        {/* Types of Event Handlers */}
        <section>
          <h2
            className={`text-2xl font-semibold mb-3 ${
              darkMode ? "text-blue-300" : "text-[#0d47a1]"
            }`}
          >
            🔹 Types of Event Handlers
          </h2>

          <h3 className="text-xl font-semibold text-[#1a5276] dark:text-blue-300 mt-4 mb-2">
            1️⃣ Inline Event Handler
          </h3>
          <p className="text-lg mb-2">
            Defined directly inside HTML using attributes like{" "}
            <code className="bg-gray-100 dark:bg-gray-700 text-red-600 px-1.5 py-0.5 rounded">
              onclick
            </code>
            .
          </p>
          <pre className="bg-[#272822] text-[#f8f8f2] rounded-lg p-4 text-sm overflow-x-auto mb-6">
{`<button onclick="alert('Button Clicked!')">Click Me</button>`}
          </pre>

          <h3 className="text-xl font-semibold text-[#1a5276] dark:text-blue-300 mt-6 mb-2">
            2️⃣ DOM Level 0 (Classic Method)
          </h3>
          <p className="text-lg mb-2">
            Assigned directly to a DOM element property in JavaScript.
          </p>
          <pre className="bg-[#272822] text-[#f8f8f2] rounded-lg p-4 text-sm overflow-x-auto mb-6">
{`<button id="btn">Click Me</button>

<script>
  const btn = document.getElementById('btn');
  btn.onclick = function() {
    alert('Button clicked!');
  };
</script>`}
          </pre>

          <h3 className="text-xl font-semibold text-[#1a5276] dark:text-blue-300 mt-6 mb-2">
            3️⃣ DOM Level 2 (Modern Method)
          </h3>
          <p className="text-lg mb-2">
            Uses{" "}
            <code className="bg-gray-100 dark:bg-gray-700 text-red-600 px-1.5 py-0.5 rounded">
              addEventListener()
            </code>{" "}
            to attach multiple handlers for the same event.
          </p>
          <pre className="bg-[#272822] text-[#f8f8f2] rounded-lg p-4 text-sm overflow-x-auto mb-6">
{`<button id="myButton">Click Me</button>

<script>
  const myButton = document.getElementById('myButton');
  myButton.addEventListener('click', function() {
    alert('Clicked using addEventListener!');
  });
</script>`}
          </pre>
        </section>

        <hr
          className={`my-8 ${
            darkMode ? "border-gray-700" : "border-gray-300"
          }`}
        />

        {/* Removing Event Listener */}
        <section>
          <h2
            className={`text-2xl font-semibold mb-3 ${
              darkMode ? "text-blue-300" : "text-[#0d47a1]"
            }`}
          >
            🔹 Removing an Event Listener
          </h2>
          <pre className="bg-[#272822] text-[#f8f8f2] rounded-lg p-4 text-sm overflow-x-auto mb-6">
{`function showMessage() {
  alert('Hello!');
}

myButton.addEventListener('click', showMessage);

// To remove:
myButton.removeEventListener('click', showMessage);`}
          </pre>
        </section>

        <hr
          className={`my-8 ${
            darkMode ? "border-gray-700" : "border-gray-300"
          }`}
        />

        {/* Event Object */}
        <section>
          <h2
            className={`text-2xl font-semibold mb-3 ${
              darkMode ? "text-blue-300" : "text-[#0d47a1]"
            }`}
          >
            🔹 Event Object
          </h2>
          <p className="text-lg mb-2">
            When an event occurs, JavaScript passes an{" "}
            <code className="bg-gray-100 dark:bg-gray-700 text-red-600 px-1.5 py-0.5 rounded">
              event
            </code>{" "}
            object containing details like the target element, mouse coordinates, and key pressed.
          </p>
          <pre className="bg-[#272822] text-[#f8f8f2] rounded-lg p-4 text-sm overflow-x-auto mb-6">
{`document.addEventListener('click', function(event) {
  console.log('Clicked Element:', event.target);
  console.log('Mouse X:', event.clientX);
  console.log('Mouse Y:', event.clientY);
});`}
          </pre>
        </section>

        <hr
          className={`my-8 ${
            darkMode ? "border-gray-700" : "border-gray-300"
          }`}
        />

        {/* Common Events */}
        <section>
          <h2
            className={`text-2xl font-semibold mb-3 ${
              darkMode ? "text-blue-300" : "text-[#0d47a1]"
            }`}
          >
            🔹 Common Mouse and Keyboard Events
          </h2>
          <ul className="list-disc list-inside ml-4 mb-6 text-lg">
            <li>
              <code className="bg-gray-100 dark:bg-gray-700 text-red-600 px-1.5 py-0.5 rounded">
                click
              </code>{" "}
              – Mouse click
            </li>
            <li>
              <code className="bg-gray-100 dark:bg-gray-700 text-red-600 px-1.5 py-0.5 rounded">
                dblclick
              </code>{" "}
              – Double click
            </li>
            <li>
              <code className="bg-gray-100 dark:bg-gray-700 text-red-600 px-1.5 py-0.5 rounded">
                mousedown
              </code>{" "}
              /{" "}
              <code className="bg-gray-100 dark:bg-gray-700 text-red-600 px-1.5 py-0.5 rounded">
                mouseup
              </code>{" "}
              – Mouse press/release
            </li>
            <li>
              <code className="bg-gray-100 dark:bg-gray-700 text-red-600 px-1.5 py-0.5 rounded">
                keydown
              </code>{" "}
              /{" "}
              <code className="bg-gray-100 dark:bg-gray-700 text-red-600 px-1.5 py-0.5 rounded">
                keyup
              </code>{" "}
              – Key press/release
            </li>
            <li>
              <code className="bg-gray-100 dark:bg-gray-700 text-red-600 px-1.5 py-0.5 rounded">
                input
              </code>{" "}
              – User input in form fields
            </li>
            <li>
              <code className="bg-gray-100 dark:bg-gray-700 text-red-600 px-1.5 py-0.5 rounded">
                submit
              </code>{" "}
              – Form submission
            </li>
          </ul>
        </section>

        <hr
          className={`my-8 ${
            darkMode ? "border-gray-700" : "border-gray-300"
          }`}
        />

        {/* Multiple Events Example */}
        <section>
          <h2
            className={`text-2xl font-semibold mb-3 ${
              darkMode ? "text-blue-300" : "text-[#0d47a1]"
            }`}
          >
            🔹 Example: Handling Multiple Events
          </h2>
          <pre className="bg-[#272822] text-[#f8f8f2] rounded-lg p-4 text-sm overflow-x-auto mb-6">
{`<button id="demoBtn">Try Events</button>

<script>
  const demoBtn = document.getElementById('demoBtn');

  function handleClick() {
    console.log('Clicked!');
  }

  function handleMouseOver() {
    console.log('Mouse Over!');
  }

  demoBtn.addEventListener('click', handleClick);
  demoBtn.addEventListener('mouseover', handleMouseOver);
</script>`}
          </pre>
        </section>

        <hr
          className={`my-8 ${
            darkMode ? "border-gray-700" : "border-gray-300"
          }`}
        />

        {/* Summary */}
        <section>
          <h2
            className={`text-2xl font-semibold mb-3 ${
              darkMode ? "text-blue-300" : "text-[#0d47a1]"
            }`}
          >
            ✅ Summary
          </h2>
          <ul className="list-disc list-inside ml-4 mb-8 text-lg">
            <li>Event handlers respond to user or browser actions.</li>
            <li>
              <code className="bg-gray-100 dark:bg-gray-700 text-red-600 px-1.5 py-0.5 rounded">
                addEventListener()
              </code>{" "}
              is preferred over inline event attributes.
            </li>
            <li>Remove event listeners when no longer needed to prevent memory leaks.</li>
            <li>
              Use the{" "}
              <code className="bg-gray-100 dark:bg-gray-700 text-red-600 px-1.5 py-0.5 rounded">
                event
              </code>{" "}
              object to access detailed information about the event.
            </li>
          </ul>
        </section>

        <hr
          className={`my-8 ${
            darkMode ? "border-gray-700" : "border-gray-300"
          }`}
        />

        {/* Footer */}
        <footer
          className={`text-center text-sm mt-10 ${
            darkMode ? "text-gray-300" : "text-gray-600"
          }`}
        >
          <p>
            <strong className={darkMode ? "text-blue-300" : "text-blue-600"}>
              Author:
            </strong>{" "}
            Bhupendra Singh <br />
            <strong className={darkMode ? "text-blue-300" : "text-blue-600"}>
              Upload Date:
            </strong>{" "}
            October 2025
          </p>
        </footer>
      </div>
    </div>
  );
};

export default EventBasic;
