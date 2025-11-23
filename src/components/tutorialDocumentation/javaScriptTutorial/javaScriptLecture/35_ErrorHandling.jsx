import React, { useContext } from "react";
import { ThemeContext } from "../../../../contexts/ThemeContext";

const ErrorHandling = () => {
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
          ⚙️ Error Handling in JavaScript (With Real-Time Purpose)
        </h1>

        {/* Introduction */}
        <p className="text-lg mb-4">
          In real-world JavaScript projects, errors can happen during{" "}
          <strong className="text-blue-600 dark:text-blue-300">API calls</strong>,{" "}
          <strong className="text-blue-600 dark:text-blue-300">user input</strong>, or{" "}
          <strong className="text-blue-600 dark:text-blue-300">data processing</strong>.{" "}
          <strong className="text-blue-600 dark:text-blue-300">Error handling</strong> helps catch
          these issues safely instead of letting your app crash.
        </p>

        <hr className="border-gray-300 dark:border-gray-700 my-8" />

        {/* try...catch */}
        <h2 className="text-2xl font-semibold mb-3 text-[#0d47a1] dark:text-[#64b5f6]">
          1️⃣ try...catch Statement
        </h2>
        <p className="text-lg mb-4">
          The{" "}
          <code className="bg-gray-100 dark:bg-gray-700 text-red-600 px-1.5 py-0.5 rounded">
            try
          </code>{" "}
          block runs your code normally. If an error happens, control jumps to
          the{" "}
          <code className="bg-gray-100 dark:bg-gray-700 text-red-600 px-1.5 py-0.5 rounded">
            catch
          </code>{" "}
          block.
        </p>

        <pre className="bg-gray-100 dark:bg-gray-700 text-red-600 text-sm p-5 rounded-xl mb-6 overflow-x-auto border-l-4 border-[#1a5276] dark:border-blue-400">
{`try {
  let a = 10;
  let b = c + a; // c is not defined
  console.log(b);
} catch (error) {
  console.log("Error found:", error.message);
}`}
        </pre>

        <p className="text-lg mb-8">
          ✅ <strong className="text-blue-600 dark:text-blue-300">Real-Time Purpose:</strong> User input errors,
          API failures, and unexpected behavior.
        </p>

        <hr className="border-gray-300 dark:border-gray-700 my-8" />

        {/* try...catch...finally */}
        <h2 className="text-2xl font-semibold mb-3 text-[#0d47a1] dark:text-[#64b5f6]">
          2️⃣ try...catch...finally Statement
        </h2>
        <p className="text-lg mb-4">
          The{" "}
          <code className="bg-gray-100 dark:bg-gray-700 text-red-600 px-1.5 py-0.5 rounded">
            finally
          </code>{" "}
          block runs every time — even if an error occurs.
        </p>

        <pre className="bg-gray-100 dark:bg-gray-700 text-red-600 text-sm p-5 rounded-xl mb-6 overflow-x-auto border-l-4 border-[#1a5276] dark:border-blue-400">
{`try {
  console.log("Connecting to server...");
  throw new Error("Connection lost!");
} catch (error) {
  console.log("Error:", error.message);
} finally {
  console.log("Closing connection...");
}`}
        </pre>

        <p className="text-lg mb-8">
          ⚙️ Used for cleanup like closing databases or removing UI loaders.
        </p>

        <hr className="border-gray-300 dark:border-gray-700 my-8" />

        {/* throw */}
        <h2 className="text-2xl font-semibold mb-3 text-[#0d47a1] dark:text-[#64b5f6]">
          3️⃣ throw Statement
        </h2>
        <p className="text-lg mb-4">
          Create custom errors using{" "}
          <code className="bg-gray-100 dark:bg-gray-700 text-red-600 px-1.5 py-0.5 rounded">
            throw
          </code>.
        </p>

        <pre className="bg-gray-100 dark:bg-gray-700 text-red-600 text-sm p-5 rounded-xl mb-6 overflow-x-auto border-l-4 border-[#1a5276] dark:border-blue-400">
{`function checkAge(age) {
  if (age < 18) {
    throw "You must be 18+ to register.";
  }
  return "Registration successful!";
}`}
        </pre>

        <p className="text-lg mb-8">
          📌 Used widely in form validation.
        </p>

        <hr className="border-gray-300 dark:border-gray-700 my-8" />

        {/* Error Types */}
        <h2 className="text-2xl font-semibold mb-3 text-[#0d47a1] dark:text-[#64b5f6]">
          4️⃣ Common Error Types
        </h2>

        <ul className="list-disc list-inside ml-4 mb-6 text-lg space-y-2">
          <li><strong className="text-blue-600 dark:text-blue-300">ReferenceError:</strong> Variable not declared</li>
          <li><strong className="text-blue-600 dark:text-blue-300">TypeError:</strong> Invalid type usage</li>
          <li><strong className="text-blue-600 dark:text-blue-300">SyntaxError:</strong> Wrong code syntax</li>
          <li><strong className="text-blue-600 dark:text-blue-300">RangeError:</strong> Invalid range value</li>
        </ul>

        <pre className="bg-gray-100 dark:bg-gray-700 text-sm p-5 rounded-xl mb-6 overflow-x-auto text-red-600 border-l-4 border-[#1a5276] dark:border-blue-400">
{`try {
  let num = 10;
  num.toUpperCase();
} catch (error) {
  console.log("Error Type:", error.name);
  console.log("Message:", error.message);
}`}
        </pre>

        <hr className="border-gray-300 dark:border-gray-700 my-8" />

        {/* Async Errors */}
        <h2 className="text-2xl font-semibold mb-3 text-[#0d47a1] dark:text-[#64b5f6]">
          5️⃣ Async Error Handling (API Example)
        </h2>

        <pre className="bg-gray-100 dark:bg-gray-700 text-sm p-5 rounded-xl mb-6 overflow-x-auto text-red-600 border-l-4 border-[#1a5276] dark:border-blue-400">
{`async function fetchData() {
  try {
    let response = await fetch("https://invalid-url.com");
    let data = await response.json();
  } catch (error) {
    console.log("Network Error:", error.message);
  } finally {
    console.log("Fetch attempt complete.");
  }
}

fetchData();`}
        </pre>

        <hr className="border-gray-300 dark:border-gray-700 my-8" />

        {/* Summary */}
        <h2 className="text-2xl font-semibold mb-3 text-[#0d47a1] dark:text-[#64b5f6]">
          ✅ Summary
        </h2>
        <ul className="list-disc list-inside ml-4 text-lg space-y-2 mb-8">
          <li><strong className="text-blue-600 dark:text-blue-300">try...catch:</strong> handle runtime errors</li>
          <li><strong className="text-blue-600 dark:text-blue-300">finally:</strong> cleanup code always</li>
          <li><strong className="text-blue-600 dark:text-blue-300">throw:</strong> custom errors</li>
          <li><strong className="text-blue-600 dark:text-blue-300">async/await:</strong> smooth async handling</li>
        </ul>

        {/* Footer */}
        <footer className="text-center text-sm text-gray-600 dark:text-gray-300 mt-10">
          <strong className="text-blue-600 dark:text-[#4db6ac]">Author:</strong> Bhupendra Singh <br />
          <strong className="text-blue-600 dark:text-[#4db6ac]">Upload Date:</strong> October 2025
        </footer>

      </div>
    </div>
  );
};

export default ErrorHandling;
