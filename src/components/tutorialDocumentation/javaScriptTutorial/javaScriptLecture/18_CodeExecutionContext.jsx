import React, { useContext } from "react";
import { ThemeContext } from "../../../../contexts/ThemeContext";
import cec from "../../../../../src/assets/CodeExecutionContext.jpg";

const CodeExecutionContext = () => {
  const { darkMode } = useContext(ThemeContext);

  return (
    <div
      className={`min-h-screen w-full py-10 px-6 transition-all duration-300 ${
        darkMode ? "bg-gray-900 text-gray-100" : "bg-[#f5f7fa] text-[#222]"
      }`}
    >
      {/* Main Content Card */}
      <div
        className={`w-full shadow-lg rounded-none sm:rounded-xl p-10 sm:p-12 border-t-4 transition-all duration-300 ${
          darkMode ? "bg-gray-800 border-blue-400" : "bg-white border-[#1a5276]"
        }`}
      >
        <h1
          className={`text-3xl sm:text-4xl font-bold text-center mb-6 ${
            darkMode ? "text-blue-300" : "text-[#1a5276]"
          }`}
        >
          ⚙️ Code Execution Context in JavaScript
        </h1>

        <p className="text-lg mb-4">
          The{" "}
          <strong className={darkMode ? "text-blue-300" : "text-blue-600"}>
            Code Execution Context
          </strong>{" "}
          is the environment in which JavaScript code runs. It defines what variables,
          functions, and objects are accessible and determines how the code executes.
        </p>

        <hr className={`${darkMode ? "border-gray-600" : "border-gray-300"} my-8`} />

        {/* Types of Execution Context */}
        <h2
          className={`text-2xl font-semibold mb-3 ${
            darkMode ? "text-blue-300" : "text-[#0d47a1]"
          }`}
        >
          🔹 Types of Execution Context
        </h2>
        <ul className="list-disc list-inside ml-4 mb-6 text-lg">
          <li>
            <strong className={darkMode ? "text-blue-300" : "text-blue-600"}>
              Global Execution Context (GEC):
            </strong>{" "}
            The default context where JavaScript runs initially.
          </li>
          <li>
            <strong className={darkMode ? "text-blue-300" : "text-blue-600"}>
              Function Execution Context (FEC):
            </strong>{" "}
            Created whenever a function is invoked, containing its own scope and variables.
          </li>
          <li>
            <strong className={darkMode ? "text-blue-300" : "text-blue-600"}>
              Eval Execution Context (EEC):
            </strong>{" "}
            Created by the{" "}
            <code
              className={`px-1.5 py-0.5 rounded ${
                darkMode ? "bg-gray-700 text-red-400" : "bg-gray-100 text-red-600"
              }`}
            >
              eval()
            </code>{" "}
            function for dynamic code execution.
          </li>
        </ul>

        <hr className={`${darkMode ? "border-gray-600" : "border-gray-300"} my-8`} />

        {/* Execution Lifecycle */}
        <h2
          className={`text-2xl font-semibold mb-3 ${
            darkMode ? "text-blue-300" : "text-[#0d47a1]"
          }`}
        >
          🔹 Execution Context Lifecycle
        </h2>
        <p className="text-lg mb-4">Each context passes through the following phases:</p>

        <ol className="list-decimal list-inside ml-4 mb-6 text-lg">
          <li>
            <strong className={darkMode ? "text-blue-300" : "text-blue-600"}>
              Creation Phase:
            </strong>{" "}
            Variables & functions are hoisted; scope is created.
          </li>
          <li>
            <strong className={darkMode ? "text-blue-300" : "text-blue-600"}>
              Activation Phase:
            </strong>{" "}
            Code executes and{" "}
            <code
              className={`px-1.5 py-0.5 rounded ${
                darkMode ? "bg-gray-700 text-red-400" : "bg-gray-100 text-red-600"
              }`}
            >
              this
            </code>{" "}
            is defined.
          </li>
          <li>
            <strong className={darkMode ? "text-blue-300" : "text-blue-600"}>
              Termination Phase:
            </strong>{" "}
            Execution context is removed & memory is cleared.
          </li>
        </ol>

        <hr className={`${darkMode ? "border-gray-600" : "border-gray-300"} my-8`} />

        {/* Global Execution Context */}
        <h2
          className={`text-2xl font-semibold mb-3 ${
            darkMode ? "text-blue-300" : "text-[#0d47a1]"
          }`}
        >
          🔹 Global Execution Context (GEC)
        </h2>
        <ul className="list-disc list-inside ml-4 mb-6 text-lg">
          <li>Only one GEC per program.</li>
          <li>Global variables are accessible everywhere.</li>
          <li>Acts as the parent scope for all functions.</li>
        </ul>

        <hr className={`${darkMode ? "border-gray-600" : "border-gray-300"} my-8`} />

        {/* Function Execution Context */}
        <h2
          className={`text-2xl font-semibold mb-3 ${
            darkMode ? "text-blue-300" : "text-[#0d47a1]"
          }`}
        >
          🔹 Function Execution Context (FEC)
        </h2>
        <ul className="list-disc list-inside ml-4 mb-6 text-lg">
          <li>Every function call creates a fresh context.</li>
          <li>Variables inside are in local scope.</li>
          <li>Supports closures.</li>
        </ul>

        <hr className={`${darkMode ? "border-gray-600" : "border-gray-300"} my-8`} />

        {/* Eval Execution Context */}
        <h2
          className={`text-2xl font-semibold mb-3 ${
            darkMode ? "text-blue-300" : "text-[#0d47a1]"
          }`}
        >
          🔹 Eval Execution Context (EEC)
        </h2>
        <ul className="list-disc list-inside ml-4 mb-6 text-lg">
          <li>Scope resolved at runtime.</li>
          <li>Can access parent variables.</li>
          <li>May cause security risk if misused.</li>
        </ul>

        <hr className={`${darkMode ? "border-gray-600" : "border-gray-300"} my-8`} />

        {/* Call Stack */}
        <h2
          className={`text-2xl font-semibold mb-3 ${
            darkMode ? "text-blue-300" : "text-[#0d47a1]"
          }`}
        >
          🔹 Call Stack
        </h2>

        <p className="text-lg mb-4">
          Maintains all active execution contexts using{" "}
          <strong className={darkMode ? "text-blue-300" : "text-blue-600"}>
            LIFO (Last In, First Out)
          </strong>{" "}
          rule.
        </p>

        <img
          src={cec}
          alt="Code Execution Context Diagram"
          className="w-full max-w-3xl mx-auto rounded-xl shadow-lg mb-8"
        />

        <hr className={`${darkMode ? "border-gray-600" : "border-gray-300"} my-8`} />

        {/* Key Notes */}
        <h2
          className={`text-2xl font-semibold mb-3 ${
            darkMode ? "text-blue-300" : "text-[#0d47a1]"
          }`}
        >
          🔹 Key Notes
        </h2>

        <ul className="list-disc list-inside ml-4 mb-8 text-lg">
          <li>Only one Global Execution Context.</li>
          <li>Each function gets its own Function Execution Context.</li>
          <li>Execution Contexts are managed by the Call Stack.</li>
        </ul>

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

export default CodeExecutionContext;
