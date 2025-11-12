import React from "react";

const FormsAttributesValidation = () => {
  return (
    <div className="min-h-screen w-full bg-[#f5f7fa] text-[#222] py-10 px-4 sm:px-8">
      <div className="w-full bg-white shadow-lg rounded-none p-8 sm:p-10 border-t-4 border-[#1a5276]">
        {/* Title */}
        <h1 className="text-4xl font-bold text-center text-[#1a5276] mb-8">
          ✅ HTML — Form Attributes & Validation
        </h1>

        {/* Introduction */}
        <p className="text-lg mb-4">
          Form attributes control how data is collected and submitted, while{" "}
          <strong className="text-blue-600">validation</strong> ensures that the
          data entered by the user is **correct, complete, and meaningful** before submission.
        </p>

        <p className="text-lg mb-6">
          HTML5 provides built-in validation features, so you can create
          user-friendly forms **without writing any JavaScript**.
        </p>

        <hr className="border-gray-300 my-8" />

        {/* Section 1 — Common Form Attributes */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🔹 Common Form Attributes
        </h2>

        <table className="w-full border-collapse border border-gray-300 text-center text-sm sm:text-base mb-8">
          <thead className="bg-[#1a5276] text-white">
            <tr>
              <th className="border border-gray-300 p-2">Attribute</th>
              <th className="border border-gray-300 p-2">Purpose</th>
              <th className="border border-gray-300 p-2">Example</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border p-2">action</td>
              <td className="border p-2">Specifies where to send the form data</td>
              <td className="border p-2">action="/submit"</td>
            </tr>
            <tr>
              <td className="border p-2">method</td>
              <td className="border p-2">Defines HTTP method — GET or POST</td>
              <td className="border p-2">method="post"</td>
            </tr>
            <tr>
              <td className="border p-2">enctype</td>
              <td className="border p-2">Encoding type when submitting forms</td>
              <td className="border p-2">enctype="multipart/form-data"</td>
            </tr>
            <tr>
              <td className="border p-2">autocomplete</td>
              <td className="border p-2">Enables browser autocomplete</td>
              <td className="border p-2">autocomplete="on"</td>
            </tr>
            <tr>
              <td className="border p-2">novalidate</td>
              <td className="border p-2">Disables HTML5 validation</td>
              <td className="border p-2">&lt;form novalidate&gt;</td>
            </tr>
          </tbody>
        </table>

        <hr className="border-gray-300 my-8" />

        {/* Section 2 — Input Attributes */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🔹 Common Input Attributes
        </h2>

        <ul className="list-disc list-inside ml-4 mb-6 text-lg">
          <li>
            <strong>required:</strong> Field must be filled before submission.
          </li>
          <li>
            <strong>readonly:</strong> Field cannot be changed by the user.
          </li>
          <li>
            <strong>disabled:</strong> Field is inactive and skipped on submit.
          </li>
          <li>
            <strong>placeholder:</strong> Provides a hint inside the field.
          </li>
          <li>
            <strong>value:</strong> Sets a default input value.
          </li>
          <li>
            <strong>min / max:</strong> Sets numeric or date limits.
          </li>
          <li>
            <strong>pattern:</strong> Defines a regular expression for input format.
          </li>
          <li>
            <strong>maxlength / minlength:</strong> Restricts text length.
          </li>
        </ul>

        <hr className="border-gray-300 my-8" />

        {/* Section 3 — Example: Validation in Action */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🔹 Example — HTML Form with Validation
        </h2>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded-lg mb-6 overflow-x-auto">
{`<form action="/submit" method="post">
  <label for="username">Username:</label>
  <input type="text" id="username" name="username" required minlength="3" maxlength="15">

  <label for="email">Email:</label>
  <input type="email" id="email" name="email" required>

  <label for="password">Password:</label>
  <input type="password" id="password" name="password" required pattern="[A-Za-z0-9]{6,}">

  <input type="submit" value="Register">
</form>`}
        </pre>

        {/* Live Demo */}
        <div className="bg-[#eef5ff] border border-[#1a5276] p-6 rounded-lg mb-8 max-w-lg mx-auto">
          <form
            onSubmit={(e) => e.preventDefault()}
            className="flex flex-col gap-4"
          >
            <label htmlFor="username" className="font-semibold text-[#0d47a1]">
              Username (3–15 chars):
            </label>
            <input
              type="text"
              id="username"
              name="username"
              placeholder="Enter username"
              required
              minLength="3"
              maxLength="15"
              className="border border-gray-300 p-2 rounded focus:ring-2 focus:ring-[#1a5276]"
            />

            <label htmlFor="email" className="font-semibold text-[#0d47a1]">
              Email:
            </label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="Enter email"
              required
              className="border border-gray-300 p-2 rounded focus:ring-2 focus:ring-[#1a5276]"
            />

            <label htmlFor="password" className="font-semibold text-[#0d47a1]">
              Password (min 6 letters or numbers):
            </label>
            <input
              type="password"
              id="password"
              name="password"
              pattern="[A-Za-z0-9]{6,}"
              placeholder="Create password"
              required
              className="border border-gray-300 p-2 rounded focus:ring-2 focus:ring-[#1a5276]"
            />

            <button
              type="submit"
              className="bg-[#1a5276] text-white py-2 rounded hover:bg-[#154360] transition-all"
            >
              Register
            </button>
          </form>
        </div>

        <p className="text-lg mb-6">
          Try submitting the form without filling all fields — HTML will display
          automatic validation messages.
        </p>

        <hr className="border-gray-300 my-8" />

        {/* Section 4 — Regular Expression (pattern attribute) */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🔹 Using the <code>pattern</code> Attribute
        </h2>

        <p className="text-lg mb-4">
          The <strong>pattern</strong> attribute uses a{" "}
          <strong>Regular Expression (RegEx)</strong> to define acceptable
          formats for input fields.
        </p>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded-lg mb-6 overflow-x-auto">
{`<input type="text" pattern="[A-Za-z]{3,}" title="Only letters, min 3 characters">`}
        </pre>

        <ul className="list-disc list-inside ml-4 mb-6 text-lg">
          <li><strong>[A-Za-z]</strong> → only letters allowed.</li>
          <li><strong>{`{3,}`}</strong> → at least 3 characters.</li>
          <li><strong>title</strong> → shows custom message on error.</li>
        </ul>

        <hr className="border-gray-300 my-8" />

        {/* Section 5 — Built-in Validation Types */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🔹 Built-in HTML Validation Types
        </h2>

        <table className="w-full border-collapse border border-gray-300 text-center text-sm sm:text-base mb-8">
          <thead className="bg-[#1a5276] text-white">
            <tr>
              <th className="border border-gray-300 p-2">Input Type</th>
              <th className="border border-gray-300 p-2">Validation Rule</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border p-2">type="email"</td>
              <td className="border p-2">Checks for valid email format</td>
            </tr>
            <tr>
              <td className="border p-2">type="url"</td>
              <td className="border p-2">Checks for valid URL</td>
            </tr>
            <tr>
              <td className="border p-2">type="number"</td>
              <td className="border p-2">Allows only numeric values</td>
            </tr>
            <tr>
              <td className="border p-2">type="tel"</td>
              <td className="border p-2">Accepts valid phone number patterns</td>
            </tr>
            <tr>
              <td className="border p-2">required</td>
              <td className="border p-2">Prevents submission of empty fields</td>
            </tr>
          </tbody>
        </table>

        <hr className="border-gray-300 my-8" />

        {/* Section 6 — Disabling and Readonly */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🔹 Disabled vs Readonly
        </h2>

        <table className="w-full border-collapse border border-gray-300 text-center text-sm sm:text-base mb-8">
          <thead className="bg-[#1a5276] text-white">
            <tr>
              <th className="border border-gray-300 p-2">Attribute</th>
              <th className="border border-gray-300 p-2">Behavior</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border p-2">readonly</td>
              <td className="border p-2">Value is visible but cannot be changed.</td>
            </tr>
            <tr>
              <td className="border p-2">disabled</td>
              <td className="border p-2">Field is inactive and not submitted.</td>
            </tr>
          </tbody>
        </table>

        <hr className="border-gray-300 my-8" />

        {/* Summary */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">📋 Summary</h2>
        <ul className="list-disc list-inside ml-4 mb-6 text-lg">
          <li>HTML forms use attributes like <strong>action</strong> and <strong>method</strong> to control data flow.</li>
          <li>Validation ensures accurate and complete data entry.</li>
          <li>Use <strong>required</strong>, <strong>pattern</strong>, <strong>min/max</strong> to guide users.</li>
          <li>Built-in validation reduces JavaScript dependency.</li>
          <li><strong>readonly</strong> and <strong>disabled</strong> manage user access to fields.</li>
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

export default FormsAttributesValidation;
