import React from "react";

const AccessibilityAndARIA = () => {
  return (
    <div className="min-h-screen w-full bg-[#f5f7fa] text-[#222] py-10 px-4 sm:px-8">
      <div className="w-full bg-white shadow-lg rounded-none p-8 sm:p-10 border-t-4 border-[#1a5276]">
        {/* Title */}
        <h1 className="text-4xl font-bold text-center text-[#1a5276] mb-8">
          ♿ HTML — Accessibility & ARIA
        </h1>

        {/* Introduction */}
        <p className="text-lg mb-4">
          <strong className="text-blue-600">Accessibility</strong> in web
          development ensures that websites and web applications are usable by
          everyone — including people with visual, auditory, motor, or cognitive
          disabilities.
        </p>

        <p className="text-lg mb-6">
          <strong className="text-blue-600">ARIA (Accessible Rich Internet Applications)</strong>
          is a set of HTML attributes that add extra semantic information to
          elements, especially when standard HTML elements are not enough.
        </p>

        <hr className="border-gray-300 my-8" />

        {/* Why Accessibility */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🌍 Why Accessibility Matters
        </h2>

        <ul className="list-disc list-inside text-lg ml-4 mb-6">
          <li>✅ Ensures equal access for users with disabilities.</li>
          <li>✅ Improves user experience for everyone.</li>
          <li>✅ Makes websites compatible with assistive technologies (like screen readers).</li>
          <li>✅ Enhances SEO and usability.</li>
          <li>✅ Required by global standards (WCAG & ADA).</li>
        </ul>

        <hr className="border-gray-300 my-8" />

        {/* What is ARIA */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🔹 What is ARIA?
        </h2>
        <p className="text-lg mb-4">
          ARIA stands for{" "}
          <strong className="text-blue-600">
            Accessible Rich Internet Applications
          </strong>. It provides extra attributes to make dynamic or custom UI
          elements accessible when native HTML semantics are missing.
        </p>

        <p className="text-lg mb-6">
          ARIA helps assistive technologies (like screen readers) understand
          the <strong>role</strong>, <strong>state</strong>, and{" "}
          <strong>properties</strong> of elements.
        </p>

        <hr className="border-gray-300 my-8" />

        {/* Common ARIA Attributes */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🧩 Common ARIA Attributes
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
              <td className="border p-2">aria-label</td>
              <td className="border p-2">
                Provides a custom label when no visible text exists.
              </td>
              <td className="border p-2">
                &lt;button aria-label="Close"&gt;❌&lt;/button&gt;
              </td>
            </tr>
            <tr>
              <td className="border p-2">aria-hidden</td>
              <td className="border p-2">
                Hides element from assistive technology.
              </td>
              <td className="border p-2">
                &lt;span aria-hidden="true"&gt;★&lt;/span&gt;
              </td>
            </tr>
            <tr>
              <td className="border p-2">aria-live</td>
              <td className="border p-2">
                Announces updates to dynamic content (like chat or alerts).
              </td>
              <td className="border p-2">
                &lt;div aria-live="polite"&gt;New message received&lt;/div&gt;
              </td>
            </tr>
            <tr>
              <td className="border p-2">role</td>
              <td className="border p-2">
                Defines the role of a custom element (like button, alert, menu).
              </td>
              <td className="border p-2">
                &lt;div role="alert"&gt;Form Submitted!&lt;/div&gt;
              </td>
            </tr>
            <tr>
              <td className="border p-2">aria-expanded</td>
              <td className="border p-2">
                Indicates whether content (like dropdown) is expanded or
                collapsed.
              </td>
              <td className="border p-2">
                &lt;button aria-expanded="false"&gt;Menu&lt;/button&gt;
              </td>
            </tr>
          </tbody>
        </table>

        <hr className="border-gray-300 my-8" />

        {/* Examples */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          💬 Example: Accessible Button and Alert
        </h2>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded-lg mb-6 overflow-x-auto">
{`<!-- Button with custom label -->
<button aria-label="Open Navigation Menu">☰</button>

<!-- Hidden decorative icon -->
<span aria-hidden="true">★</span>

<!-- Live region for dynamic updates -->
<div aria-live="polite" role="status">
  Form submitted successfully!
</div>`}
        </pre>

        {/* Live Demo */}
        <div className="bg-[#eef5ff] border border-[#1a5276] p-6 rounded-lg mb-8 text-center space-y-3">
          <button
            aria-label="Open Navigation Menu"
            className="bg-[#1a5276] text-white px-6 py-2 rounded-md font-semibold hover:bg-[#154360] transition-colors"
          >
            ☰ Menu
          </button>

          <div className="text-yellow-500 text-2xl" aria-hidden="true">
            ★ Decorative Star (Hidden from Screen Readers)
          </div>

          <div
            aria-live="polite"
            role="status"
            className="bg-green-100 text-green-800 p-3 rounded-md mt-4"
          >
            ✅ Form submitted successfully!
          </div>
        </div>

        <p className="text-lg mb-6">
          In this example:
          <br />• The <strong>button</strong> is labeled for screen readers using{" "}
          <code>aria-label</code>.<br />• The <strong>star icon</strong> is
          hidden from assistive technology.<br />• The{" "}
          <strong>live region</strong> announces updates dynamically.
        </p>

        <hr className="border-gray-300 my-8" />

        {/* Roles Section */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🧱 ARIA Roles
        </h2>

        <p className="text-lg mb-4">
          Roles define what a custom element represents to assistive technology.
          For example:
        </p>

        <table className="w-full border-collapse border border-gray-300 text-center text-sm sm:text-base mb-8">
          <thead className="bg-[#1a5276] text-white">
            <tr>
              <th className="border border-gray-300 p-2">Role</th>
              <th className="border border-gray-300 p-2">Purpose</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border p-2">button</td>
              <td className="border p-2">Clickable element (acts like a button)</td>
            </tr>
            <tr>
              <td className="border p-2">alert</td>
              <td className="border p-2">Displays important, time-sensitive message</td>
            </tr>
            <tr>
              <td className="border p-2">dialog</td>
              <td className="border p-2">Defines a modal or popup window</td>
            </tr>
            <tr>
              <td className="border p-2">navigation</td>
              <td className="border p-2">Marks a set of navigation links</td>
            </tr>
            <tr>
              <td className="border p-2">progressbar</td>
              <td className="border p-2">Represents progress of a task</td>
            </tr>
          </tbody>
        </table>

        <hr className="border-gray-300 my-8" />

        {/* Best Practices */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          💡 Best Practices for Accessibility & ARIA
        </h2>

        <ul className="list-disc list-inside text-lg ml-4 mb-6">
          <li>✅ Prefer native HTML elements (like &lt;button&gt; or &lt;nav&gt;) before using ARIA.</li>
          <li>✅ Use <strong>aria-label</strong> for non-text controls.</li>
          <li>✅ Hide decorative elements with <strong>aria-hidden="true"</strong>.</li>
          <li>✅ Use <strong>role</strong> to define custom components.</li>
          <li>✅ Always test with screen readers and keyboard navigation.</li>
        </ul>

        <hr className="border-gray-300 my-8" />

        {/* Summary */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">📋 Summary</h2>

        <ul className="list-disc list-inside text-lg ml-4 mb-6">
          <li>
            Accessibility ensures websites are usable by everyone.
          </li>
          <li>
            ARIA adds meaning and accessibility to dynamic or custom UI elements.
          </li>
          <li>
            Use ARIA attributes like <strong>aria-label</strong>, <strong>aria-live</strong>,
            <strong>aria-hidden</strong>, and <strong>role</strong> carefully.
          </li>
          <li>
            Test your website’s accessibility regularly with screen readers.
          </li>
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

export default AccessibilityAndARIA;
