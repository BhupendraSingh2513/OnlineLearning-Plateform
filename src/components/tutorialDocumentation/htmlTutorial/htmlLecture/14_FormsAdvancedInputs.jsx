import React from "react";

const FormsAdvancedInputs = () => {
  return (
    <div className="min-h-screen w-full bg-[#f5f7fa] text-[#222] py-10 px-4 sm:px-8">
      <div className="w-full bg-white shadow-lg rounded-none p-8 sm:p-10 border-t-4 border-[#1a5276]">
        {/* Title */}
        <h1 className="text-4xl font-bold text-center text-[#1a5276] mb-8">
          🧩 HTML — Forms Advanced Inputs
        </h1>

        {/* Intro */}
        <p className="text-lg mb-4">
          HTML5 introduced many <strong className="text-blue-600">advanced input types</strong> that enhance user experience by providing built-in validation, controls, and UI widgets.
        </p>
        <p className="text-lg mb-6">
          These inputs make forms more powerful, user-friendly, and interactive — without needing JavaScript.
        </p>

        <hr className="border-gray-300 my-8" />

        {/* Advanced Input Types Overview */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-4">
          🔹 Common Advanced Input Types
        </h2>

        <ul className="list-disc list-inside ml-4 mb-6 text-lg">
          <li><strong>date</strong> — Select a date.</li>
          <li><strong>time</strong> — Select a time.</li>
          <li><strong>datetime-local</strong> — Select both date and time.</li>
          <li><strong>color</strong> — Choose a color using a color picker.</li>
          <li><strong>range</strong> — Slider input for numeric ranges.</li>
          <li><strong>file</strong> — Upload files from the device.</li>
          <li><strong>number</strong> — Restrict input to numbers only.</li>
          <li><strong>search</strong> — Special styling for search boxes.</li>
          <li><strong>tel</strong> — For telephone numbers.</li>
          <li><strong>url</strong> — For valid URLs.</li>
        </ul>

        <hr className="border-gray-300 my-8" />

        {/* Live Form Demo */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-4">
          🔹 Example — Advanced Form Inputs
        </h2>

        <div className="bg-[#eef5ff] border border-[#1a5276] p-6 rounded-lg mb-8 max-w-lg mx-auto">
          <form className="flex flex-col gap-4">
            <label htmlFor="birthday" className="font-semibold text-[#0d47a1]">
              Select your Birth Date:
            </label>
            <input
              type="date"
              id="birthday"
              className="border border-gray-300 p-2 rounded focus:outline-none focus:ring-2 focus:ring-[#1a5276]"
            />

            <label htmlFor="appt-time" className="font-semibold text-[#0d47a1]">
              Choose Meeting Time:
            </label>
            <input
              type="time"
              id="appt-time"
              className="border border-gray-300 p-2 rounded focus:ring-2 focus:ring-[#1a5276]"
            />

            <label htmlFor="fav-color" className="font-semibold text-[#0d47a1]">
              Pick a Favorite Color:
            </label>
            <input
              type="color"
              id="fav-color"
              className="w-16 h-10 border border-gray-300 rounded"
            />

            <label htmlFor="volume" className="font-semibold text-[#0d47a1]">
              Adjust Volume:
            </label>
            <input
              type="range"
              id="volume"
              min="0"
              max="100"
              className="accent-[#1a5276]"
            />

            <label htmlFor="resume" className="font-semibold text-[#0d47a1]">
              Upload Resume (PDF only):
            </label>
            <input
              type="file"
              id="resume"
              accept=".pdf"
              className="border border-gray-300 p-2 rounded"
            />

            <label htmlFor="website" className="font-semibold text-[#0d47a1]">
              Personal Website:
            </label>
            <input
              type="url"
              id="website"
              placeholder="https://example.com"
              className="border border-gray-300 p-2 rounded focus:ring-2 focus:ring-[#1a5276]"
            />

            <label htmlFor="phone" className="font-semibold text-[#0d47a1]">
              Phone Number:
            </label>
            <input
              type="tel"
              id="phone"
              placeholder="123-456-7890"
              className="border border-gray-300 p-2 rounded focus:ring-2 focus:ring-[#1a5276]"
            />

            <label htmlFor="search" className="font-semibold text-[#0d47a1]">
              Search Topic:
            </label>
            <input
              type="search"
              id="search"
              placeholder="Search here..."
              className="border border-gray-300 p-2 rounded focus:ring-2 focus:ring-[#1a5276]"
            />

            <button
              type="submit"
              className="bg-[#1a5276] text-white py-2 rounded hover:bg-[#154360] transition-all mt-2"
            >
              Submit Form
            </button>
          </form>
        </div>

        <hr className="border-gray-300 my-8" />

        {/* Datalist Example */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-4">
          🔹 Using &lt;datalist&gt; for Suggestions
        </h2>

        <p className="text-lg mb-4">
          The <strong className="text-blue-600">&lt;datalist&gt;</strong> element provides a list of predefined options that users can select from while typing.
        </p>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded-lg mb-6 overflow-x-auto">
{`<label for="browser">Choose your browser:</label>
<input list="browsers" id="browser" name="browser">
<datalist id="browsers">
  <option value="Chrome">
  <option value="Firefox">
  <option value="Edge">
  <option value="Safari">
</datalist>`}
        </pre>

        <div className="bg-[#eef5ff] border border-[#1a5276] p-6 rounded-lg mb-8 max-w-md mx-auto">
          <label htmlFor="browser" className="font-semibold text-[#0d47a1]">
            Choose your browser:
          </label>
          <input
            list="browsers"
            id="browser"
            name="browser"
            className="border border-gray-300 p-2 rounded w-full focus:ring-2 focus:ring-[#1a5276]"
          />
          <datalist id="browsers">
            <option value="Chrome" />
            <option value="Firefox" />
            <option value="Edge" />
            <option value="Safari" />
          </datalist>
        </div>

        <hr className="border-gray-300 my-8" />

        {/* Select and Option */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-4">
          🔹 Dropdown Menu using &lt;select&gt;
        </h2>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded-lg mb-6 overflow-x-auto">
{`<label for="country">Choose your country:</label>
<select id="country" name="country">
  <option value="india">India</option>
  <option value="usa">USA</option>
  <option value="uk">UK</option>
</select>`}
        </pre>

        <div className="bg-[#eef5ff] border border-[#1a5276] p-6 rounded-lg mb-8 max-w-md mx-auto">
          <label htmlFor="country" className="font-semibold text-[#0d47a1]">
            Choose your country:
          </label>
          <select
            id="country"
            className="border border-gray-300 p-2 rounded w-full focus:ring-2 focus:ring-[#1a5276]"
          >
            <option>India</option>
            <option>USA</option>
            <option>UK</option>
            <option>Canada</option>
          </select>
        </div>

        <hr className="border-gray-300 my-8" />

        {/* Attributes Table */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-4">
          📊 Common Attributes for Advanced Inputs
        </h2>

        <table className="w-full border-collapse border border-gray-300 text-center text-sm sm:text-base mb-8">
          <thead className="bg-[#1a5276] text-white">
            <tr>
              <th className="border border-gray-300 p-2">Attribute</th>
              <th className="border border-gray-300 p-2">Description</th>
              <th className="border border-gray-300 p-2">Example</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border p-2">min / max</td>
              <td className="border p-2">Defines numeric or range limits</td>
              <td className="border p-2">&lt;input type="number" min="1" max="10"&gt;</td>
            </tr>
            <tr>
              <td className="border p-2">step</td>
              <td className="border p-2">Controls increment value</td>
              <td className="border p-2">&lt;input type="range" step="10"&gt;</td>
            </tr>
            <tr>
              <td className="border p-2">accept</td>
              <td className="border p-2">Restricts upload file types</td>
              <td className="border p-2">&lt;input type="file" accept=".pdf"&gt;</td>
            </tr>
            <tr>
              <td className="border p-2">list</td>
              <td className="border p-2">Connects to a datalist</td>
              <td className="border p-2">&lt;input list="options"&gt;</td>
            </tr>
            <tr>
              <td className="border p-2">multiple</td>
              <td className="border p-2">Allows multiple file selections</td>
              <td className="border p-2">&lt;input type="file" multiple&gt;</td>
            </tr>
          </tbody>
        </table>

        <hr className="border-gray-300 my-8" />

        {/* Summary */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-4">📋 Summary</h2>
        <ul className="list-disc list-inside ml-4 mb-6 text-lg">
          <li>HTML5 introduced modern, user-friendly form inputs.</li>
          <li>Inputs like <strong>date</strong>, <strong>color</strong>, and <strong>range</strong> simplify user data entry.</li>
          <li><strong>datalist</strong> and <strong>select</strong> improve usability with suggestions and dropdowns.</li>
          <li>Use proper attributes (<strong>min</strong>, <strong>max</strong>, <strong>step</strong>) for validation and accuracy.</li>
        </ul>

        {/* Footer */}
        <footer className="text-center text-gray-600 text-sm mt-10">
          <p>
            <strong className="text-blue-600">Author:</strong> Bhupendra Singh <br />
            <strong className="text-blue-600">Upload Date:</strong> November 2025
          </p>
        </footer>
      </div>
    </div>
  );
};

export default FormsAdvancedInputs;
