import React from "react";

const CallbackHell = () => {
  return (
    <div className="min-h-screen w-full bg-[#f5f7fa] text-[#222] py-10 px-6">
      {/* Main Card */}
      <div className="w-full bg-white shadow-lg rounded-none sm:rounded-xl p-10 sm:p-12 border-t-4 border-[#1a5276]">
        
        {/* Title */}
        <h1 className="text-3xl sm:text-4xl font-bold text-center text-[#1a5276] mb-6">
          📘 Callback Hell in JavaScript
        </h1>

        {/* Definition */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">🔹 Definition</h2>
          <p className="text-lg mb-4">
            <strong className="text-blue-600">Callback Hell</strong> occurs when multiple
            asynchronous operations are nested inside each other, creating code that is
            difficult to read, debug, and maintain. It’s often caused by callbacks used for
            handling asynchronous tasks like API calls, timers, or file operations.
          </p>
          <p className="text-lg mb-4">
            In simple words: <strong className="text-blue-600">Callback Hell</strong> is when you
            have callbacks inside callbacks, forming a{" "}
            <strong className="text-blue-600">“pyramid of doom”</strong>.
          </p>
        </section>

        <hr className="border-gray-300 my-8" />

        {/* Syntax */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">🔹 Syntax Example</h2>
          <pre className="bg-gray-100 border-l-4 border-[#1a5276] p-4 rounded-lg text-sm overflow-x-auto mb-4">
{`asyncOperation1(function(result1) {
    asyncOperation2(result1, function(result2) {
        asyncOperation3(result2, function(result3) {
            asyncOperation4(result3, function(result4) {
                console.log("All operations done!");
            });
        });
    });
});`}
          </pre>
          <p className="text-lg mb-4">
            This deep nesting quickly becomes messy as more asynchronous operations are added.
          </p>
        </section>

        <hr className="border-gray-300 my-8" />

        {/* Example 1 */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">🔹 Example: Callback Hell</h2>
          <pre className="bg-gray-100 border-l-4 border-[#1a5276] p-4 rounded-lg text-sm overflow-x-auto mb-4">
{`// Function that accepts a callback
function getData(data, nextData) {
  setTimeout(() => {
    console.log("Data:", data);
    if (nextData) {
      nextData();
    }
  }, 2000);
}

// Callback nesting
console.log("Getting data 1...");
getData(1, () => {
  console.log("Getting data 2...");
  getData(2, () => {
    console.log("Getting data 3...");
    getData(3, () => {
      console.log("Getting data 4...");
      getData(4);
    });
  });
});`}
          </pre>
          <p className="text-lg mb-4">
            As you can see, callbacks are nested inside each other — forming a pyramid structure
            that becomes hard to maintain.
          </p>
        </section>

        <hr className="border-gray-300 my-8" />

        {/* Example 2 - Refactor */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">🔹 Refactored Code Example</h2>
          <pre className="bg-gray-100 border-l-4 border-[#1a5276] p-4 rounded-lg text-sm overflow-x-auto mb-4">
{`function getData(data, nextData) {
  setTimeout(() => {
    console.log("Data:", data);
    if (nextData) {
      nextData();
    }
  }, 2000);
}

// Breaking the pyramid into separate functions
function step3() {
  console.log("Getting data 3...");
  getData(3);
}

function step2() {
  console.log("Getting data 2...");
  getData(2, step3);
}

function step1() {
  console.log("Getting data 1...");
  getData(1, step2);
}

step1();`}
          </pre>
          <p className="text-lg mb-4">
            This version improves readability by separating each step into its own function.
          </p>
        </section>

        <hr className="border-gray-300 my-8" />

        {/* Avoiding Callback Hell */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
            🔹 How to Avoid Callback Hell
          </h2>
          <ul className="list-disc list-inside ml-4 mb-6 text-lg">
            <li>
              ✅ Use <strong className="text-blue-600">Promises</strong> to chain asynchronous
              operations in a cleaner way.
            </li>
            <li>
              ✅ Use <strong className="text-blue-600">async/await</strong> for readable and modern
              asynchronous code.
            </li>
            <li>
              ✅ Always handle errors properly inside callbacks.
            </li>
          </ul>
        </section>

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

export default CallbackHell;
