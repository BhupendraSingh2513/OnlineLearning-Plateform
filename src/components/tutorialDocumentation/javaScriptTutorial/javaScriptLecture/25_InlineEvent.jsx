import React, { useContext } from "react";
import { ThemeContext } from "../../../../contexts/ThemeContext";

const InlineEvent = () => {
  const { darkMode } = useContext(ThemeContext);

  return (
    <div
      className={`min-h-screen w-full py-10 px-6 transition-all duration-300 ${
        darkMode ? "bg-gray-900 text-gray-100" : "bg-[#f5f7fa] text-[#222]"
      }`}
    >
      <div
        className={`w-full shadow-lg rounded-none sm:rounded-xl p-10 sm:p-12 border-t-4 transition-all duration-300 leading-relaxed ${
          darkMode ? "bg-gray-800 border-blue-400" : "bg-white border-[#1a5276]"
        }`}
      >
        <h1
          className={`text-3xl sm:text-4xl font-bold text-center mb-6 ${
            darkMode ? "text-blue-300" : "text-[#1a5276]"
          }`}
        >
          ⚡ Inline Event Handlers in JavaScript
        </h1>

        {/* Definition */}
        <section className="mb-10">
          <h2
            className={`text-2xl font-semibold mb-3 ${
              darkMode ? "text-blue-300" : "text-[#0d47a1]"
            }`}
          >
            🔹 Definition
          </h2>
          <p className="text-lg mb-4">
            An{" "}
            <strong className={darkMode ? "text-blue-300" : "text-blue-600"}>
              inline event handler
            </strong>{" "}
            allows JavaScript code to be executed directly within an HTML element using
            attributes like{" "}
            <code className="bg-gray-100 dark:bg-gray-700 text-red-500 px-1.5 py-0.5 rounded">
              onClick
            </code>
            ,{" "}
            <code className="bg-gray-100 dark:bg-gray-700 text-red-500 px-1.5 py-0.5 rounded">
              onMouseOver
            </code>{" "}
            etc.
          </p>

          <div
            className={`p-5 rounded-xl shadow-sm border-l-4 ${
              darkMode
                ? "bg-gray-700 border-green-400"
                : "bg-green-50 border-green-700"
            }`}
          >
            <p className="font-semibold mb-2">
              Example:
            </p>
            <pre className="bg-gray-200 dark:bg-gray-900 border-l-4 dark:border-green-500 border-green-700 p-3 rounded-xl text-sm overflow-x-auto">
{`<button onclick="alert('Hello!')">Click Me</button>`}
            </pre>
          </div>
        </section>

        <hr className={`${darkMode ? "border-gray-700" : "border-gray-300"} my-8`} />

        {/* Syntax */}
        <section className="mb-10">
          <h2
            className={`text-2xl font-semibold mb-3 ${
              darkMode ? "text-blue-300" : "text-[#0d47a1]"
            }`}
          >
            🔹 Syntax
          </h2>
          <div
            className={`p-4 rounded-xl mb-5 border-l-4 ${
              darkMode
                ? "bg-gray-700 border-orange-500"
                : "bg-amber-50 border-[#ef6c00]"
            }`}
          >
            <pre className="text-sm overflow-x-auto">
{`<tagname onevent="JavaScript Code">Content</tagname>`}
            </pre>
          </div>

          <p className="text-lg font-semibold mb-2">Example:</p>
          <pre className="bg-gray-200 dark:bg-gray-900 border-l-4 dark:border-blue-400 border-[#0d47a1] p-3 rounded-xl text-sm overflow-x-auto">
{`<button onclick="myFunction()">Click Here</button>

<script>
  function myFunction() {
      alert("Button was clicked!");
  }
</script>`}
          </pre>
        </section>

        <hr className={`${darkMode ? "border-gray-700" : "border-gray-300"} my-8`} />

        {/* Types */}
        <section className="mb-10">
          <h2 className={`text-2xl font-semibold mb-3 ${darkMode ? "text-blue-300" : "text-[#0d47a1]"}`}>
            🔹 Common Types of Inline Event Handlers
          </h2>
          <ul className="list-disc list-inside ml-4 text-lg">
            <li><code className="inline-code">onclick</code> – Click event</li>
            <li><code className="inline-code">ondblclick</code> – Double click</li>
            <li><code className="inline-code">onmouseover</code> – Mouse enters</li>
            <li><code className="inline-code">onmouseout</code> – Mouse leaves</li>
            <li><code className="inline-code">onkeydown / onkeyup</code> – Key press</li>
            <li><code className="inline-code">onchange</code> – Input changed</li>
            <li><code className="inline-code">onfocus</code> – Focus gained</li>
            <li><code className="inline-code">onload</code> – Page loads</li>
          </ul>
        </section>

        <hr className={`${darkMode ? "border-gray-700" : "border-gray-300"} my-8`} />

        {/* Examples */}
        <section className="mb-10">
          <h2 className={`text-2xl font-semibold mb-3 ${darkMode ? "text-blue-300" : "text-[#0d47a1]"}`}>
            🔹 Examples
          </h2>

          <h3 className="text-xl font-semibold mb-2">1️⃣ onclick</h3>
          <pre className="example-pre">
{`<button onclick="alert('Welcome to Inline Event Handling!')">Click Me</button>`}
          </pre>

          <h3 className="text-xl font-semibold mb-2">2️⃣ onmouseover / onmouseout</h3>
          <pre className="example-pre">
{`<h2 onmouseover="this.style.color='red'" onmouseout="this.style.color='black'">
  Hover over me!
</h2>`}
          </pre>

          <h3 className="text-xl font-semibold mb-2">3️⃣ onchange</h3>
          <pre className="example-pre">
{`<select onchange="alert('You selected: ' + this.value)">
  <option>Apple</option>
  <option>Banana</option>
  <option>Mango</option>
</select>`}
          </pre>

          <h3 className="text-xl font-semibold mb-2">4️⃣ keydown / keyup</h3>
          <pre className="example-pre">
{`<input type="text" onkeydown="console.log('Key Pressed')" 
onkeyup="console.log('Key Released')" placeholder="Type something...">`}
          </pre>
        </section>

        <hr className={`${darkMode ? "border-gray-700" : "border-gray-300"} my-8`} />

        {/* Pros & Cons */}
        <section className="mb-10">
          <h2 className="section-title">🔹 Advantages</h2>
          <ul className="list-disc list-inside ml-4 mb-6 text-lg">
            <li>Quick and simple for small tasks</li>
            <li>Useful in basic demos or testing</li>
          </ul>

          <h2 className="section-title">🔹 Disadvantages</h2>
          <ul className="list-disc list-inside ml-4 text-lg">
            <li>Difficult to maintain in large projects</li>
            <li>HTML and JavaScript become mixed</li>
            <li>Not scalable for production apps</li>
          </ul>
        </section>

        <hr className={`${darkMode ? "border-gray-700" : "border-gray-300"} my-8`} />

        {/* Best Practice */}
        <section>
          <h2 className="section-title">🔹 Best Practice</h2>
          <p className="text-lg mb-3">
            Use{" "}
            <code className="bg-gray-100 dark:bg-gray-700 text-red-500 px-1 py-0.5 rounded">
              addEventListener()
            </code>{" "}
            instead of inline events:
          </p>
          <pre className="example-pre">
{`<button id="btn">Click Me</button>

<script>
  document.getElementById("btn").addEventListener("click", function() {
      alert("This is better practice!");
  });
</script>`}
          </pre>
        </section>

        {/* Footer */}
        <footer className="text-center text-sm mt-10 opacity-80">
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

export default InlineEvent;
