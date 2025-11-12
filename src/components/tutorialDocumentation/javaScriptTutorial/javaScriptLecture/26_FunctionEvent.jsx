import React from "react";

const FunctionEvent = () => {
  return (
    <div className="min-h-screen w-full bg-[#f5f7fa] text-[#222] py-10 px-6">
      <div className="w-full bg-white shadow-lg rounded-none sm:rounded-xl p-10 sm:p-12 border-t-4 border-[#1a5276]">
        <h1 className="text-3xl sm:text-4xl font-bold text-center text-[#1a5276] mb-6">
          ⚡ Event Handlers using DOM Property
        </h1>

        {/* Definition */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
            🔹 Definition
          </h2>
          <p className="text-lg mb-4">
            An <strong className="text-blue-600">Event Handler</strong> is a
            JavaScript function that executes when a specific event occurs on an
            HTML element. When using{" "}
            <strong className="text-blue-600">DOM properties</strong>, handlers
            are assigned directly to elements using properties like{" "}
            <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">
              onclick
            </code>
            ,{" "}
            <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">
              onmouseover
            </code>
            , etc.
          </p>
        </section>

        <hr className="border-gray-300 my-8" />

        {/* Syntax */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
            🔹 Syntax
          </h2>
          <pre className="bg-[#f8f9fa] border-l-4 border-[#1a5276] p-4 rounded-xl text-sm overflow-x-auto">
{`// Syntax:
element.event = functionName;

// Example:
document.getElementById("btn").onclick = myFunction;

function myFunction() {
  alert("Button clicked!");
}`}
          </pre>
        </section>

        <hr className="border-gray-300 my-8" />

        {/* Types of Events */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
            🔹 Types of Event Handlers (Using DOM Property)
          </h2>
          <p className="text-lg mb-4">
            JavaScript supports several{" "}
            <strong className="text-blue-600">event handler properties</strong>{" "}
            to handle user interactions dynamically. Below are some examples:
          </p>
        </section>

        {/* Individual Event Examples */}
        {[
          {
            title: "1️⃣ onclick",
            def: "The onclick event fires when an element is clicked.",
            syntax: "element.onclick = functionName;",
            code: `<button id="btn1">Click Me</button>

<script>
  let btn = document.getElementById("btn1");
  btn.onclick = function() {
    alert("Button Clicked!");
  };
</script>`,
          },
          {
            title: "2️⃣ ondblclick",
            def: "Fires when an element is double-clicked.",
            syntax: "element.ondblclick = functionName;",
            code: `<button id="btn2">Double Click Me</button>

<script>
  let btn2 = document.getElementById("btn2");
  btn2.ondblclick = function() {
    alert("Button Double Clicked!");
  };
</script>`,
          },
          {
            title: "3️⃣ onmouseover",
            def: "Triggers when the mouse pointer moves over an element.",
            syntax: "element.onmouseover = functionName;",
            code: `<div id="box1" style="width:150px;height:100px;background-color:lightblue;text-align:center;">
  Hover Me
</div>

<script>
  let box = document.getElementById("box1");
  box.onmouseover = function() {
    box.style.backgroundColor = "orange";
    box.innerText = "Mouse Over!";
  };
</script>`,
          },
          {
            title: "4️⃣ onmouseout",
            def: "Occurs when the mouse pointer leaves an element.",
            syntax: "element.onmouseout = functionName;",
            code: `<div id="box2" style="width:150px;height:100px;background-color:lightgreen;text-align:center;">
  Move Out
</div>

<script>
  let box2 = document.getElementById("box2");
  box2.onmouseout = function() {
    box2.style.backgroundColor = "lightgreen";
    box2.innerText = "Mouse Out!";
  };
</script>`,
          },
          {
            title: "5️⃣ onkeydown",
            def: "Fires when a key is pressed down.",
            syntax: "element.onkeydown = functionName;",
            code: `<input type="text" id="textInput" placeholder="Type something...">

<script>
  let input = document.getElementById("textInput");
  input.onkeydown = function() {
    console.log("A key is pressed down!");
  };
</script>`,
          },
          {
            title: "6️⃣ onkeyup",
            def: "Fires when a key is released.",
            syntax: "element.onkeyup = functionName;",
            code: `<input type="text" id="input2" placeholder="Release a key...">

<script>
  let input2 = document.getElementById("input2");
  input2.onkeyup = function() {
    console.log("Key released!");
  };
</script>`,
          },
          {
            title: "7️⃣ onchange",
            def: "Fires when input value changes and focus is lost.",
            syntax: "element.onchange = functionName;",
            code: `<input type="text" id="nameInput" placeholder="Enter name">

<script>
  let nameInput = document.getElementById("nameInput");
  nameInput.onchange = function() {
    alert("Value Changed: " + nameInput.value);
  };
</script>`,
          },
          {
            title: "8️⃣ onload",
            def: "Executes after the page or image has fully loaded.",
            syntax: "window.onload = functionName;",
            code: `<script>
  window.onload = function() {
    alert("Page Loaded Successfully!");
  };
</script>`,
          },
        ].map((event, i) => (
          <section
            key={i}
            className="mb-10 p-6 bg-gray-50 rounded-xl border border-gray-200 shadow-sm"
          >
            <h3 className="text-xl font-semibold text-[#1a5276] mb-2">
              {event.title}
            </h3>
            <p className="text-lg mb-2">
              <strong className="text-blue-600">Definition:</strong> {event.def}
            </p>
            <p className="text-lg mb-2">
              <strong className="text-blue-600">Syntax:</strong>{" "}
              <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">
                {event.syntax}
              </code>
            </p>
            <pre className="bg-[#f8f9fa] border-l-4 border-[#1a5276] p-4 rounded-xl text-sm overflow-x-auto">
              {event.code}
            </pre>
          </section>
        ))}

        <hr className="border-gray-300 my-8" />

        {/* Advantages and Limitations */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
            🔹 Advantages of Using DOM Property Event Handlers
          </h2>
          <ul className="list-disc list-inside ml-4 mb-6 text-lg">
            <li>Simple and direct way to attach event listeners.</li>
            <li>Easy to understand and implement.</li>
            <li>Great for small scripts and single event handling per element.</li>
          </ul>

          <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
            🔹 Limitations
          </h2>
          <ul className="list-disc list-inside ml-4 mb-6 text-lg">
            <li>Only one handler per event property (new overwrites old).</li>
            <li>
              Use{" "}
              <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">
                addEventListener()
              </code>{" "}
              for multiple events on the same element.
            </li>
          </ul>
        </section>

        <hr className="border-gray-300 my-8" />

        {/* Footer */}
        <footer className="text-center text-gray-600 text-sm mt-10">
          <p>
            <strong className="text-blue-600">Author:</strong> Bhupendra Singh
            <br />
            <strong className="text-blue-600">Upload Date:</strong> October 2025
          </p>
        </footer>
      </div>
    </div>
  );
};

export default FunctionEvent;
