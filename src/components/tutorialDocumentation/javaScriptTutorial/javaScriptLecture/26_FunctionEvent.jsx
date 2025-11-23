import React, { useContext } from "react";
import { ThemeContext } from "../../../../contexts/ThemeContext";

const FunctionEvent = () => {
  const { darkMode } = useContext(ThemeContext);

  return (
    <div
      className={`min-h-screen w-full py-10 px-6 transition-all duration-300 ${
        darkMode ? "bg-gray-900 text-gray-100" : "bg-[#f5f7fa] text-[#222]"
      }`}
    >
      <div
        className={`w-full shadow-lg rounded-none sm:rounded-xl p-10 sm:p-12 border-t-4 transition-all duration-300 ${
          darkMode ? "bg-gray-800 border-gray-500" : "bg-white border-[#1a5276]"
        }`}
      >
        {/* Title */}
        <h1 className="text-3xl sm:text-4xl font-bold text-center text-[#1a5276] mb-6">
          ⚡ Event Handlers using DOM Property
        </h1>

        {/* Description */}
        <p className="text-lg mb-6">
          JavaScript allows adding event handlers directly to DOM element
          properties such as{" "}
          <code className="bg-gray-200 dark:bg-gray-700 text-red-600 px-1.5 py-0.5 rounded">
            onclick
          </code>
          ,{" "}
          <code className="bg-gray-200 dark:bg-gray-700 text-red-600 px-1.5 py-0.5 rounded">
            onmouseover
          </code>{" "}
          etc. These functions run automatically when the event occurs.
        </p>

        <hr className="border-gray-400 my-8" />

        {/* Syntax */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🔹 Syntax
        </h2>
        <pre
          className={`border-l-4 p-4 rounded-xl text-sm overflow-x-auto mb-10 transition-all duration-300 ${
            darkMode
              ? "bg-gray-700 border-blue-400 text-white"
              : "bg-gray-100 border-[#1a5276] text-[#d63384]"
          }`}
        >
{`element.event = functionName;

// Example:
document.getElementById("btn").onclick = myFunction;

function myFunction() {
  alert("Button clicked!");
}`}
        </pre>

        {/** Event Examples */}
        {[
          {
            title: "1️⃣ onclick",
            code: `<button id="btn1">Click Me</button>

<script>
  let btn = document.getElementById("btn1");
  btn.onclick = function() {
    alert("Button Clicked!");
  };
</script>`
          },
          {
            title: "2️⃣ ondblclick",
            code: `<button id="btn2">Double Click Me</button>

<script>
  let btn2 = document.getElementById("btn2");
  btn2.ondblclick = function() {
    alert("Button Double Clicked!");
  };
</script>`
          },
          {
            title: "3️⃣ onmouseover",
            code: `<div id="box1" style="width:150px;height:100px;background-color:lightblue;text-align:center;">
  Hover Me
</div>

<script>
  let box = document.getElementById("box1");
  box.onmouseover = function() {
    box.style.backgroundColor = "orange";
    box.innerText = "Mouse Over!";
  };
</script>`
          },
          {
            title: "4️⃣ onmouseout",
            code: `<div id="box2" style="width:150px;height:100px;background-color:lightgreen;text-align:center;">
  Move Out
</div>

<script>
  let box2 = document.getElementById("box2");
  box2.onmouseout = function() {
    box2.style.backgroundColor = "lightgreen";
    box2.innerText = "Mouse Out!";
  };
</script>`
          }
        ].map((item, i) => (
          <section key={i} className="mb-10">
            <h3 className="text-xl font-semibold text-[#1a5276] mb-2">
              {item.title}
            </h3>
            <pre
              className={`border-l-4 p-4 rounded-xl text-sm overflow-x-auto transition-all duration-300 ${
                darkMode
                  ? "bg-gray-700 border-blue-400 text-white"
                  : "bg-gray-100 border-[#1a5276] text-[#d63384]"
              }`}
            >
              {item.code}
            </pre>
          </section>
        ))}

        <hr className="border-gray-400 my-8" />

        {/* Footer */}
        <footer className="text-center text-gray-600 dark:text-gray-300 text-sm mt-10">
          <strong>Author:</strong> Bhupendra Singh <br />
          <strong>Upload Date:</strong> October 2025
        </footer>
      </div>
    </div>
  );
};

export default FunctionEvent;
