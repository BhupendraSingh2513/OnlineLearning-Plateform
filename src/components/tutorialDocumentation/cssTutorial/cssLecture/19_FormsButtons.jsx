import React, { useContext } from "react";
import { ThemeContext } from "../../../../contexts/ThemeContext";

const FormsButtons = () => {
  const { darkMode } = useContext(ThemeContext);

  return (
    <div
      className={`min-h-screen w-full py-10 px-6 transition-colors duration-300
      ${darkMode ? "bg-gray-900 text-gray-100" : "bg-[#f5f7fa] text-[#222]"}`}
    >
      <div
        className={`w-full shadow-lg rounded-none sm:rounded-xl p-10 sm:p-12 border-t-4 transition-colors duration-300
        ${darkMode ? "bg-gray-800 border-blue-400" : "bg-white border-[#1a5276]"}`}
      >

        {/* Title */}
        <h1 className="text-3xl sm:text-4xl font-bold text-center text-[#1a5276] mb-8">
          📝 CSS Forms & Buttons — Styling, Hover, Focus States
        </h1>

        <p className="text-lg mb-4">
          Forms and buttons are essential UI components.  
          In this lesson, you will learn how to style:
        </p>

        <ul className="list-disc list-inside ml-4 text-lg mb-6">
          <li>Input fields</li>
          <li>Focus states</li>
          <li>Buttons (hover, active)</li>
          <li>Error & success states</li>
          <li>Form layout patterns</li>
        </ul>

        <hr className="border-gray-300 my-8" />

        {/* Styling Inputs */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🔹 Styling Input Fields
        </h2>

        <p className="text-lg mb-4">
          Inputs look plain by default. You can use padding, border, and radius to make them attractive.
        </p>

        <h3 className="text-xl font-semibold text-[#0d47a1] mb-2">CSS:</h3>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded-lg mb-6 overflow-x-auto">
{`input {
  width: 100%;
  padding: 12px 15px;
  font-size: 16px;
  border: 2px solid #ccc;
  border-radius: 6px;
  outline: none;
  transition: 0.3s;
}

/* Focus State */
input:focus {
  border-color: #4e73df;
  box-shadow: 0 0 5px rgba(78, 115, 223, 0.5);
}`}
        </pre>

        <div className="bg-gray-50 p-6 rounded-lg mb-10">
          <label className="block mb-2 text-lg font-semibold">Name:</label>
          <input
            placeholder="Enter your name"
            className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg outline-none focus:border-[#4e73df] focus:shadow-[0_0_6px_rgba(78,115,223,0.5)]"
          />
        </div>

        <hr className="border-gray-300 my-8" />

        {/* Error / Success Inputs */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🔹 Error & Success Input States
        </h2>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded-lg mb-6 overflow-x-auto">
{`.input-error {
  border-color: #e74a3b;
  background: #fdecea;
}

.input-success {
  border-color: #1cc88a;
  background: #eafaf4;
}`}
        </pre>

        <div className="flex flex-col sm:flex-row gap-6 mb-10">
          <div className="flex-1">
            <label className="block mb-2 font-semibold">Error Example</label>
            <input
              value="Wrong Input"
              className="w-full px-4 py-3 border-2 rounded-lg bg-[#fdecea] border-[#e74a3b]"
            />
          </div>

          <div className="flex-1">
            <label className="block mb-2 font-semibold">Success Example</label>
            <input
              value="Correct Input"
              className="w-full px-4 py-3 border-2 rounded-lg bg-[#eafaf4] border-[#1cc88a]"
            />
          </div>
        </div>

        <hr className="border-gray-300 my-8" />

        {/* Buttons */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-4">
          🔹 Styling Buttons — Hover & Active
        </h2>

        <p className="text-lg mb-4">
          Buttons should look click-able and interactive using hover, active, and transitions.
        </p>

        <h3 className="text-xl font-semibold text-[#0d47a1] mb-2">CSS:</h3>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded-lg mb-6 overflow-x-auto">
{`button {
  background-color: #4e73df;
  color: white;
  padding: 12px 25px;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-size: 16px;
  transition: 0.3s;
}

/* Hover */
button:hover {
  background-color: #2e59d9;
}

/* Active (when clicking) */
button:active {
  background-color: #1c3faa;
  transform: scale(0.96);
}`}
        </pre>

        <div className="flex gap-6 mb-10">
          <button className="px-6 py-3 bg-[#4e73df] text-white rounded-lg font-semibold hover:bg-[#2e59d9] active:bg-[#1c3faa] active:scale-95 transition">
            Primary Button
          </button>

          <button className="px-6 py-3 bg-[#1cc88a] text-white rounded-lg font-semibold hover:bg-[#17a673] active:bg-[#0f8c57] active:scale-95 transition">
            Success Button
          </button>
        </div>

        <hr className="border-gray-300 my-8" />

        {/* Form UI */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-4">
          🔹 Complete Form UI Example
        </h2>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded-lg overflow-x-auto mb-6">
{`form {
  max-width: 400px;
  margin: auto;
}

input, button {
  width: 100%;
  margin-bottom: 15px;
}`}
        </pre>

        <div className="bg-gray-50 p-6 rounded-lg shadow mb-10 max-w-lg mx-auto">
          <form className="flex flex-col gap-4">
            <input
              type="text"
              placeholder="Email"
              className="px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-[#4e73df] focus:shadow-[0_0_6px_rgba(78,115,223,0.5)]"
            />

            <input
              type="password"
              placeholder="Password"
              className="px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-[#4e73df] focus:shadow-[0_0_6px_rgba(78,115,223,0.5)]"
            />

            <button className="bg-[#4e73df] text-white py-3 rounded-lg font-semibold hover:bg-[#2e59d9] active:bg-[#1c3faa] active:scale-95 transition">
              Login
            </button>
          </form>
        </div>

        <hr className="border-gray-300 my-8" />

        {/* Summary */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          📋 Summary — Forms & Buttons Styling
        </h2>

        <ul className="list-disc list-inside ml-4 text-lg mb-6">
          <li>Use padding + border-radius to make inputs clean</li>
          <li>Use <strong>:focus</strong> to highlight active input fields</li>
          <li>Use hover & active states for buttons</li>
          <li>Use transitions for smooth feel</li>
          <li>Validation UI with success/error styles</li>
        </ul>

        {/* Footer */}
        <footer className="text-center text-gray-600 text-sm mt-10">
          <p>
            <strong className="text-blue-600">Author:</strong> Bhupendra Singh <br />
            <strong className="text-blue-600">Upload Date:</strong> January 2026
          </p>
        </footer>

      </div>
    </div>
  );
};

export default FormsButtons;
