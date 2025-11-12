import React from "react";

const ErrorHandling = () => {
  return (
    <div className="min-h-screen w-full bg-[#f5f7fa] text-[#222] py-10 px-6">
      <div className="w-full bg-white shadow-lg rounded-none sm:rounded-xl p-10 sm:p-12 border-t-4 border-[#1a5276]">
        {/* Title */}
        <h1 className="text-3xl sm:text-4xl font-bold text-center text-[#1a5276] mb-6">
          ⚙️ Error Handling in JavaScript (With Real-Time Purpose)
        </h1>

        {/* Introduction */}
        <p className="text-lg mb-4">
          In real-world JavaScript projects, errors can happen during{" "}
          <strong className="text-blue-600">API calls</strong>,{" "}
          <strong className="text-blue-600">user input</strong>, or{" "}
          <strong className="text-blue-600">data processing</strong>.{" "}
          <strong className="text-blue-600">Error handling</strong> helps catch
          these issues safely instead of letting your app crash.
        </p>

        <hr className="border-gray-300 my-8" />

        {/* try...catch */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          1️⃣ try...catch Statement
        </h2>
        <p className="text-lg mb-4">
          The{" "}
          <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">
            try
          </code>{" "}
          block runs your code normally. If an error happens, control jumps to
          the{" "}
          <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">
            catch
          </code>{" "}
          block.
        </p>

        <pre className="bg-gray-100 text-red-600 text-sm p-5 rounded-xl mb-6 overflow-x-auto">
{`try {
  let a = 10;
  let b = c + a; // c is not defined
  console.log(b);
} catch (error) {
  console.log("Error found:", error.message);
}

// Output: Error found: c is not defined`}
        </pre>

        <p className="text-lg mb-8">
          ✅ <strong className="text-blue-600">Real-Time Purpose:</strong> Used
          when reading user input, fetching data, or performing calculations
          that might fail.
        </p>

        <hr className="border-gray-300 my-8" />

        {/* try...catch...finally */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          2️⃣ try...catch...finally Statement
        </h2>
        <p className="text-lg mb-4">
          The{" "}
          <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">
            finally
          </code>{" "}
          block runs every time — even if an error occurs or not.
        </p>

        <pre className="bg-gray-100 text-red-600 text-sm p-5 rounded-xl mb-6 overflow-x-auto">
{`try {
  console.log("Connecting to server...");
  throw new Error("Connection lost!");
} catch (error) {
  console.log("Error:", error.message);
} finally {
  console.log("Closing connection...");
}

// Output:
// Connecting to server...
// Error: Connection lost!
// Closing connection...`}
        </pre>

        <p className="text-lg mb-8">
          ✅ <strong className="text-blue-600">Real-Time Purpose:</strong> Used
          for cleanup — closing databases, logging users out, or stopping timers
          after execution.
        </p>

        <hr className="border-gray-300 my-8" />

        {/* throw */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          3️⃣ throw Statement
        </h2>
        <p className="text-lg mb-4">
          The{" "}
          <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">
            throw
          </code>{" "}
          keyword lets you create and send your own custom errors.
        </p>

        <pre className="bg-gray-100 text-red-600 text-sm p-5 rounded-xl mb-6 overflow-x-auto">
{`function checkAge(age) {
  if (age < 18) {
    throw "You must be 18+ to register.";
  }
  return "Registration successful!";
}

try {
  console.log(checkAge(15));
} catch (error) {
  console.log("Error:", error);
}

// Output: Error: You must be 18+ to register.`}
        </pre>

        <p className="text-lg mb-8">
          ✅ <strong className="text-blue-600">Real-Time Purpose:</strong> Used
          for validation — like showing “Invalid Password” or “Age too low”
          messages in forms.
        </p>

        <hr className="border-gray-300 my-8" />

        {/* Common Error Types */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          4️⃣ Common Error Types
        </h2>

        <ul className="list-disc list-inside ml-4 mb-6 text-lg">
          <li>
            <strong className="text-blue-600">ReferenceError:</strong> Variable
            not declared.
          </li>
          <li>
            <strong className="text-blue-600">TypeError:</strong> Wrong data
            type used.
          </li>
          <li>
            <strong className="text-blue-600">SyntaxError:</strong> Invalid code
            syntax.
          </li>
          <li>
            <strong className="text-blue-600">RangeError:</strong> Number or
            value out of range.
          </li>
        </ul>

        <pre className="bg-gray-100 text-red-600 text-sm p-5 rounded-xl mb-6 overflow-x-auto">
{`try {
  let num = 10;
  num.toUpperCase(); // num is not a string
} catch (error) {
  console.log("Error Type:", error.name);
  console.log("Message:", error.message);
}

// Output:
// Error Type: TypeError
// Message: num.toUpperCase is not a function`}
        </pre>

        <p className="text-lg mb-8">
          ✅ <strong className="text-blue-600">Real-Time Purpose:</strong> Helps
          developers identify exact issues during debugging.
        </p>

        <hr className="border-gray-300 my-8" />

        {/* Async error handling */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          5️⃣ Handling Errors in Async Code (API Example)
        </h2>
        <p className="text-lg mb-4">
          <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">
            try...catch
          </code>{" "}
          can also handle async errors while working with APIs.
        </p>

        <pre className="bg-gray-100 text-red-600 text-sm p-5 rounded-xl mb-6 overflow-x-auto">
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

        <p className="text-lg mb-8">
          ✅ <strong className="text-blue-600">Real-Time Purpose:</strong>{" "}
          Prevents app crashes during slow internet or API failures.
        </p>

        <hr className="border-gray-300 my-8" />

        {/* Summary */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">✅ Summary</h2>

        <ul className="list-disc list-inside ml-4 text-lg mb-8">
          <li>
            <strong className="text-blue-600">try...catch:</strong> Safely
            catches runtime errors.
          </li>
          <li>
            <strong className="text-blue-600">finally:</strong> Runs cleanup code
            after execution.
          </li>
          <li>
            <strong className="text-blue-600">throw:</strong> Create and show
            custom errors.
          </li>
          <li>
            <strong className="text-blue-600">async/await:</strong> Handle API or
            async task errors gracefully.
          </li>
        </ul>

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

export default ErrorHandling;
