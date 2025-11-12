import React from "react";

const InlineEvent = () => {
  return (
    <div className="min-h-screen w-full bg-[#f5f7fa] text-[#222] py-10 px-6">
      <div className="w-full bg-white shadow-lg rounded-none sm:rounded-xl p-10 sm:p-12 border-t-4 border-[#1a5276]">
        <h1 className="text-3xl sm:text-4xl font-bold text-center text-[#1a5276] mb-6">
          ⚡ Inline Event Handlers in JavaScript
        </h1>

        {/* Definition */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
            🔹 Definition
          </h2>
          <p className="text-lg mb-4">
            An <strong className="text-blue-600">inline event handler</strong> allows JavaScript
            code to be executed directly within an HTML element using attributes like{" "}
            <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">onClick</code>,{" "}
            <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">onMouseOver</code>, etc.
            It runs when a specific event occurs on that element.
          </p>

          <div className="bg-green-50 border-l-4 border-green-700 p-5 rounded-xl shadow-sm">
            <p className="font-semibold mb-2 text-[#1a5276]">Example:</p>
            <pre className="bg-[#f8f9fa] border-l-4 border-green-700 p-3 rounded-xl text-sm overflow-x-auto">
{`<button onclick="alert('Hello!')">Click Me</button>`}
            </pre>
            <p className="mt-2 text-lg">
              <strong className="text-blue-600">Output:</strong> Clicking the button shows an alert box saying <em>"Hello!"</em>
            </p>
          </div>
        </section>

        <hr className="border-gray-300 my-8" />

        {/* Syntax */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">🔹 Syntax</h2>
          <div className="bg-amber-50 border-l-4 border-[#ef6c00] p-4 rounded-xl mb-5">
            <pre className="text-sm text-gray-800 overflow-x-auto">
{`<tagname onevent="JavaScript Code">Content</tagname>`}
            </pre>
          </div>

          <p className="text-lg font-semibold mb-2 text-[#1a5276]">Example:</p>
          <pre className="bg-[#f8f9fa] border-l-4 border-[#0d47a1] p-3 rounded-xl text-sm overflow-x-auto">
{`<button onclick="myFunction()">Click Here</button>

<script>
  function myFunction() {
      alert("Button was clicked!");
  }
</script>`}
          </pre>
        </section>

        <hr className="border-gray-300 my-8" />

        {/* Types */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
            🔹 Common Types of Inline Event Handlers
          </h2>
          <ul className="list-disc list-inside ml-4 mb-6 text-lg">
            <li><code className="bg-gray-100 text-red-600 px-1 py-0.5 rounded">onclick</code> – Triggered when the user clicks.</li>
            <li><code className="bg-gray-100 text-red-600 px-1 py-0.5 rounded">ondblclick</code> – Triggered when the user double-clicks.</li>
            <li><code className="bg-gray-100 text-red-600 px-1 py-0.5 rounded">onmouseover</code> – Mouse moves over element.</li>
            <li><code className="bg-gray-100 text-red-600 px-1 py-0.5 rounded">onmouseout</code> – Mouse leaves element.</li>
            <li><code className="bg-gray-100 text-red-600 px-1 py-0.5 rounded">onkeydown</code> / <code className="bg-gray-100 text-red-600 px-1 py-0.5 rounded">onkeyup</code> – Key pressed or released.</li>
            <li><code className="bg-gray-100 text-red-600 px-1 py-0.5 rounded">onchange</code> – When input or dropdown value changes.</li>
            <li><code className="bg-gray-100 text-red-600 px-1 py-0.5 rounded">onfocus</code> – Input field gains focus.</li>
            <li><code className="bg-gray-100 text-red-600 px-1 py-0.5 rounded">onload</code> – Page or image finishes loading.</li>
          </ul>
        </section>

        <hr className="border-gray-300 my-8" />

        {/* Examples */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">🔹 Examples</h2>

          <h3 className="text-xl font-semibold text-[#1565c0] mb-2">1️⃣ Using onclick</h3>
          <pre className="bg-[#f8f9fa] border-l-4 border-[#1a5276] p-3 rounded-xl text-sm overflow-x-auto mb-6">
{`<button onclick="alert('Welcome to Inline Event Handling!')">Click Me</button>`}
          </pre>

          <h3 className="text-xl font-semibold text-[#1565c0] mb-2">2️⃣ Using onmouseover and onmouseout</h3>
          <pre className="bg-[#f8f9fa] border-l-4 border-[#1a5276] p-3 rounded-xl text-sm overflow-x-auto mb-6">
{`<h2 onmouseover="this.style.color='red'" onmouseout="this.style.color='black'">
  Hover over me!
</h2>`}
          </pre>

          <h3 className="text-xl font-semibold text-[#1565c0] mb-2">3️⃣ Using onchange</h3>
          <pre className="bg-[#f8f9fa] border-l-4 border-[#1a5276] p-3 rounded-xl text-sm overflow-x-auto mb-6">
{`<select onchange="alert('You selected: ' + this.value)">
  <option>Apple</option>
  <option>Banana</option>
  <option>Mango</option>
</select>`}
          </pre>

          <h3 className="text-xl font-semibold text-[#1565c0] mb-2">4️⃣ Using onkeydown and onkeyup</h3>
          <pre className="bg-[#f8f9fa] border-l-4 border-[#1a5276] p-3 rounded-xl text-sm overflow-x-auto">
{`<input type="text" onkeydown="console.log('Key Pressed')" 
onkeyup="console.log('Key Released')" placeholder="Type something...">`}
          </pre>
        </section>

        <hr className="border-gray-300 my-8" />

        {/* Advantages & Disadvantages */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
            🔹 Advantages of Inline Event Handlers
          </h2>
          <ul className="list-disc list-inside ml-4 mb-6 text-lg">
            <li>Simple and easy for small scripts.</li>
            <li>Useful for quick demos or testing.</li>
            <li>Allows embedding JavaScript directly in HTML.</li>
          </ul>

          <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
            🔹 Disadvantages of Inline Event Handlers
          </h2>
          <ul className="list-disc list-inside ml-4 text-lg">
            <li>Not suitable for large projects.</li>
            <li>Mixes HTML and JS — reduces readability.</li>
            <li>Difficult to maintain and debug.</li>
          </ul>
        </section>

        <hr className="border-gray-300 my-8" />

        {/* Best Practice */}
        <section>
          <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">🔹 Best Practice</h2>
          <p className="text-lg mb-3">
            Instead of inline attributes, use{" "}
            <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">addEventListener()</code> for clean and maintainable code:
          </p>
          <pre className="bg-[#f8f9fa] border-l-4 border-[#1a5276] p-3 rounded-xl text-sm overflow-x-auto">
{`<button id="btn">Click Me</button>

<script>
  document.getElementById("btn").addEventListener("click", function() {
      alert("This is better practice!");
  });
</script>`}
          </pre>
        </section>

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

export default InlineEvent;
