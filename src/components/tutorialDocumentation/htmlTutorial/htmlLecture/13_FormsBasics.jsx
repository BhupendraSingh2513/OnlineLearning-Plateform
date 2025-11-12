import React from "react";

const FormsBasics = () => {
  return (
    <div className="min-h-screen w-full bg-[#f5f7fa] text-[#222] py-10 px-4 sm:px-8">
      <div className="w-full bg-white shadow-lg rounded-none p-8 sm:p-10 border-t-4 border-[#1a5276]">
        {/* Title */}
        <h1 className="text-4xl font-bold text-center text-[#1a5276] mb-8">
          📋 HTML — Forms Basics
        </h1>

        {/* Introduction */}
        <p className="text-lg mb-4">
          HTML <strong className="text-blue-600">Forms</strong> allow users to
          enter data that can be sent to a server for processing — such as
          login details, feedback, or survey responses.
        </p>
        <p className="text-lg mb-6">
          A form is created using the{" "}
          <strong className="text-blue-600">&lt;form&gt;</strong> element, which
          contains input fields, labels, buttons, and more.
        </p>

        <hr className="border-gray-300 my-8" />

        {/* Structure of a Form */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🔹 Structure of a Form
        </h2>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded-lg mb-6 overflow-x-auto">
{`<form action="/submit" method="post">
  <label for="name">Name:</label>
  <input type="text" id="name" name="name">

  <label for="email">Email:</label>
  <input type="email" id="email" name="email">

  <input type="submit" value="Submit">
</form>`}
        </pre>

        <ul className="list-disc list-inside ml-4 mb-6 text-lg">
          <li>
            <strong>action:</strong> The URL where form data is sent.
          </li>
          <li>
            <strong>method:</strong> HTTP method — either <em>GET</em> or{" "}
            <em>POST</em>.
          </li>
          <li>
            <strong>label:</strong> Describes the input field for accessibility.
          </li>
          <li>
            <strong>input:</strong> Collects user data.
          </li>
        </ul>

        <hr className="border-gray-300 my-8" />

        {/* Example Live Demo */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🔹 Example — Simple Contact Form
        </h2>

        <div className="bg-[#eef5ff] border border-[#1a5276] p-6 rounded-lg mb-8 max-w-md mx-auto">
          <form className="flex flex-col gap-4">
            <label htmlFor="name" className="font-semibold text-[#0d47a1]">
              Name:
            </label>
            <input
              type="text"
              id="name"
              placeholder="Enter your name"
              className="border border-gray-300 p-2 rounded focus:outline-none focus:ring-2 focus:ring-[#1a5276]"
            />

            <label htmlFor="email" className="font-semibold text-[#0d47a1]">
              Email:
            </label>
            <input
              type="email"
              id="email"
              placeholder="Enter your email"
              className="border border-gray-300 p-2 rounded focus:outline-none focus:ring-2 focus:ring-[#1a5276]"
            />

            <label htmlFor="message" className="font-semibold text-[#0d47a1]">
              Message:
            </label>
            <textarea
              id="message"
              rows="3"
              placeholder="Your message..."
              className="border border-gray-300 p-2 rounded focus:outline-none focus:ring-2 focus:ring-[#1a5276]"
            ></textarea>

            <button
              type="submit"
              className="bg-[#1a5276] text-white py-2 rounded hover:bg-[#154360] transition-all"
            >
              Submit
            </button>
          </form>
        </div>

        <p className="text-lg mb-6">
          This form includes text, email, and textarea inputs with labels and a
          submit button. It’s styled with simple borders and focus effects.
        </p>

        <hr className="border-gray-300 my-8" />

        {/* Input Types */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🔹 Common Input Types
        </h2>
        <ul className="list-disc list-inside ml-4 mb-6 text-lg">
          <li>
            <strong>text</strong> — single-line input for plain text.
          </li>
          <li>
            <strong>email</strong> — ensures valid email format.
          </li>
          <li>
            <strong>password</strong> — hides entered text.
          </li>
          <li>
            <strong>number</strong> — numeric input only.
          </li>
          <li>
            <strong>radio</strong> — choose one option from many.
          </li>
          <li>
            <strong>checkbox</strong> — select multiple options.
          </li>
          <li>
            <strong>submit</strong> — sends the form data.
          </li>
        </ul>

        <hr className="border-gray-300 my-8" />

        {/* Form Attributes */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🔹 Important Form Attributes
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
              <td className="border p-2">action</td>
              <td className="border p-2">URL where data is sent</td>
              <td className="border p-2">action="/submit"</td>
            </tr>
            <tr>
              <td className="border p-2">method</td>
              <td className="border p-2">HTTP method (GET or POST)</td>
              <td className="border p-2">method="post"</td>
            </tr>
            <tr>
              <td className="border p-2">required</td>
              <td className="border p-2">Makes field mandatory</td>
              <td className="border p-2">&lt;input required&gt;</td>
            </tr>
            <tr>
              <td className="border p-2">placeholder</td>
              <td className="border p-2">Hint text inside field</td>
              <td className="border p-2">placeholder="Enter name"</td>
            </tr>
            <tr>
              <td className="border p-2">value</td>
              <td className="border p-2">Default input value</td>
              <td className="border p-2">value="John"</td>
            </tr>
          </tbody>
        </table>

        <hr className="border-gray-300 my-8" />

        {/* Best Practices */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🌟 Best Practices
        </h2>
        <ul className="list-disc list-inside ml-4 mb-6 text-lg">
          <li>✅ Always use <strong>&lt;label&gt;</strong> for accessibility.</li>
          <li>✅ Group related inputs using <strong>&lt;fieldset&gt;</strong>.</li>
          <li>✅ Use the <strong>required</strong> attribute for validation.</li>
          <li>✅ Provide helpful <strong>placeholder</strong> text.</li>
          <li>✅ Keep form design simple and mobile-friendly.</li>
        </ul>

        <hr className="border-gray-300 my-8" />

        {/* Summary */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">📋 Summary</h2>
        <ul className="list-disc list-inside ml-4 mb-6 text-lg">
          <li>Forms collect user input to send to a server.</li>
          <li>Use semantic tags and labels for accessibility.</li>
          <li>Common inputs include text, email, password, checkbox, and radio.</li>
          <li>Always validate input data and make fields user-friendly.</li>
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

export default FormsBasics;
