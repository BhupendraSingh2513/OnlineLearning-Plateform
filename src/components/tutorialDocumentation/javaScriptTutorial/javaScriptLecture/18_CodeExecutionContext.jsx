import React from "react";
import cec from "../../../../../src/assets/CodeExecutionContext.jpg";

const CodeExecutionContext = () => {
  return (
    <div className="min-h-screen w-full bg-[#f5f7fa] text-[#222] py-10 px-6">
      {/* Main Content Card */}
      <div className="w-full bg-white shadow-lg rounded-none sm:rounded-xl p-10 sm:p-12 border-t-4 border-[#1a5276]">
        
        <h1 className="text-3xl sm:text-4xl font-bold text-center text-[#1a5276] mb-6">
          ⚙️ Code Execution Context in JavaScript
        </h1>

        <p className="text-lg mb-4">
          The <strong className="text-blue-600">Code Execution Context</strong> is the environment in
          which JavaScript code runs. It defines what variables, functions, and objects are accessible
          and determines how the code executes.
        </p>

        <hr className="border-gray-300 my-8" />

        {/* Types of Execution Context */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🔹 Types of Execution Context
        </h2>
        <ul className="list-disc list-inside ml-4 mb-6 text-lg">
          <li>
            <strong className="text-blue-600">Global Execution Context (GEC):</strong> The default
            context where JavaScript runs initially.
          </li>
          <li>
            <strong className="text-blue-600">Function Execution Context (FEC):</strong> Created
            whenever a function is invoked, containing its own scope and variables.
          </li>
          <li>
            <strong className="text-blue-600">Eval Execution Context (EEC):</strong> Created by the{" "}
            <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">eval()</code> function
            for dynamic code execution.
          </li>
        </ul>

        <hr className="border-gray-300 my-8" />

        {/* Execution Lifecycle */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🔹 Execution Context Lifecycle
        </h2>
        <p className="text-lg mb-4">
          Each context passes through the following phases:
        </p>
        <ol className="list-decimal list-inside ml-4 mb-6 text-lg">
          <li>
            <strong className="text-blue-600">Creation Phase:</strong> Variables and functions are
            hoisted, and scope is established.
          </li>
          <li>
            <strong className="text-blue-600">Activation Phase:</strong> Code executes, variables
            initialize, and <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">this</code> is defined.
          </li>
          <li>
            <strong className="text-blue-600">Termination Phase:</strong> Context is destroyed,
            freeing up memory.
          </li>
        </ol>

        <hr className="border-gray-300 my-8" />

        {/* Global Execution Context */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🔹 Global Execution Context (GEC)
        </h2>
        <p className="text-lg mb-4">
          The <strong className="text-blue-600">GEC</strong> is created when JavaScript begins
          executing. It’s the outermost context and is associated with the{" "}
          <strong className="text-blue-600">window</strong> object in browsers.
        </p>
        <ul className="list-disc list-inside ml-4 mb-6 text-lg">
          <li>Only one GEC per program.</li>
          <li>Global variables are accessible everywhere.</li>
          <li>Acts as the default parent for all functions.</li>
        </ul>

        <hr className="border-gray-300 my-8" />

        {/* Function Execution Context */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🔹 Function Execution Context (FEC)
        </h2>
        <p className="text-lg mb-4">
          Each time a function is invoked, a new{" "}
          <strong className="text-blue-600">FEC</strong> is created.
        </p>
        <ul className="list-disc list-inside ml-4 mb-6 text-lg">
          <li>Each function call has its own execution context.</li>
          <li>Variables inside it are private (local scope).</li>
          <li>
            Supports <strong className="text-blue-600">closures</strong> — inner functions can
            access outer variables.
          </li>
        </ul>

        <hr className="border-gray-300 my-8" />

        {/* Eval Context */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🔹 Eval Execution Context (EEC)
        </h2>
        <p className="text-lg mb-4">
          Created when using{" "}
          <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">eval()</code> for dynamic
          code execution.
        </p>
        <ul className="list-disc list-inside ml-4 mb-6 text-lg">
          <li>Scope is determined at runtime.</li>
          <li>Can access outer variables.</li>
          <li>
            May pose a <strong className="text-blue-600">security risk</strong> if used improperly.
          </li>
        </ul>

        <hr className="border-gray-300 my-8" />

        {/* Call Stack */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🔹 Call Stack
        </h2>
        <p className="text-lg mb-4">
          The <strong className="text-blue-600">Call Stack</strong> keeps track of all execution
          contexts and operates in a{" "}
          <strong className="text-blue-600">LIFO (Last In, First Out)</strong> order.
        </p>
        <p className="text-lg mb-8">
          When a function is called, a new context is pushed onto the stack; when it completes, it’s
          popped off.
        </p>

        <img
          src={cec}
          alt="Code Execution Context Diagram"
          className="w-full max-w-3xl mx-auto rounded-xl shadow-lg mb-8"
        />

        <hr className="border-gray-300 my-8" />

        {/* Notes */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">🔹 Key Notes</h2>
        <ul className="list-disc list-inside ml-4 mb-8 text-lg">
          <li>Only one <strong className="text-blue-600">Global Execution Context</strong> exists.</li>
          <li>
            Each function call creates its own{" "}
            <strong className="text-blue-600">Function Execution Context</strong>.
          </li>
          <li>
            The <strong className="text-blue-600">Call Stack</strong> manages all active contexts.
          </li>
        </ul>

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

export default CodeExecutionContext;
