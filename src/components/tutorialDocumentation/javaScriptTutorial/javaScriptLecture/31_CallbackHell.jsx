import React, { useContext } from "react";
import { ThemeContext } from "../../../../contexts/ThemeContext";

const CallbackHell = () => {
  const { darkMode } = useContext(ThemeContext);

  return (
    <div
      className={`min-h-screen w-full py-10 px-6 transition-all duration-300 ${
        darkMode ? "bg-gray-900 text-gray-100" : "bg-[#f5f7fa] text-[#222]"
      }`}
    >
      <div
        className={`w-full shadow-lg rounded-none sm:rounded-xl p-10 sm:p-12 border-t-4 ${
          darkMode ? "bg-gray-800 border-[#4db6ac]" : "bg-white border-[#1a5276]"
        }`}
      >
        {/* Title */}
        <h1 className="text-3xl sm:text-4xl font-bold text-center mb-6 text-[#1a5276] dark:text-[#4db6ac]">
          📘 Callback Hell in JavaScript
        </h1>

        {/* Definition */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-3 text-[#0d47a1] dark:text-[#64b5f6]">
            🔹 Definition
          </h2>
          <p className="text-lg mb-4">
            <strong className="text-blue-600">Callback Hell</strong> occurs when multiple
            asynchronous operations are nested inside each other, creating code that is
            difficult to read, debug, and maintain.
          </p>
          <p className="text-lg">
            It forms a <strong className="text-blue-600">“pyramid of doom”</strong>.
          </p>
        </section>

        <hr className="border-gray-300 dark:border-gray-600 my-8" />

        {/* Syntax */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold text-[#0d47a1] dark:text-[#64b5f6] mb-3">
            🔹 Syntax Example
          </h2>

          <pre className="bg-gray-100 dark:bg-gray-700 border-l-4 border-[#1a5276] dark:border-blue-400 p-4 rounded-lg text-sm overflow-x-auto mb-4">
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
        </section>

        <hr className="border-gray-300 dark:border-gray-600 my-8" />

        {/* Example: Callback Hell */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-3 text-[#0d47a1] dark:text-[#64b5f6]">
            🔹 Example: Callback Hell
          </h2>

          <pre className="bg-gray-100 dark:bg-gray-700 border-l-4 border-[#1a5276] dark:border-blue-400 p-4 rounded-lg text-sm overflow-x-auto mb-4">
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
        </section>

        <hr className="border-gray-300 dark:border-gray-600 my-8" />

        {/* Refactored Example */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-3 text-[#0d47a1] dark:text-[#64b5f6]">
            🔹 Refactored Code Example
          </h2>

          <pre className="bg-gray-100 dark:bg-gray-700 border-l-4 border-[#1a5276] dark:border-blue-400 p-4 rounded-lg text-sm overflow-x-auto mb-4">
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

          <p className="text-lg">
            This improves readability and structure.
          </p>
        </section>

        <hr className="border-gray-300 dark:border-gray-600 my-8" />

        {/* How to Avoid */}
        <section>
          <h2 className="text-2xl font-semibold mb-3 text-[#0d47a1] dark:text-[#64b5f6]">
            🔹 How to Avoid Callback Hell
          </h2>

          <ul className="list-disc list-inside ml-4 text-lg space-y-2">
            <li>Use Promises</li>
            <li>Use async / await</li>
            <li>Handle errors properly</li>
          </ul>
        </section>

        {/* Footer */}
        <footer className="text-center text-sm mt-10 text-gray-600 dark:text-gray-400">
          <p>
            <strong className="text-blue-600 dark:text-[#4db6ac]">Author:</strong>{" "}
            Bhupendra Singh <br />
            <strong className="text-blue-600 dark:text-[#4db6ac]">Upload Date:</strong>{" "}
            October 2025
          </p>
        </footer>
      </div>
    </div>
  );
};

export default CallbackHell;
