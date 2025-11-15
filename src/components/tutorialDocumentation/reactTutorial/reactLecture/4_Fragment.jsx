import React from "react";

const Fragment = () => {
  return (
    <div className="min-h-screen bg-[#f5f7fa] text-[#1f2937] py-10 px-6 leading-relaxed">

      {/* MAIN HEADING */}
      <h1 className="text-3xl sm:text-4xl font-bold text-center text-[#2563eb] border-b-2 border-blue-400 pb-2 mb-8">
        React Fragment (<code>&lt;&gt; &lt;/&gt;</code>) Notes
      </h1>

      {/* SECTION 1 */}
      <section className="bg-white p-8 sm:p-10 rounded-xl shadow-lg my-8">

        <h2 className="text-2xl font-semibold text-blue-700 mb-3">
          1️⃣ What is a Fragment?
        </h2>

        <div className="bg-blue-100 p-4 border-l-4 border-blue-500 rounded mb-6">
          A <b>Fragment</b> in React is used to group multiple elements without adding extra
          nodes like <code className="bg-gray-200 px-1.5 py-0.5 rounded">&lt;div&gt;</code> to the DOM.
        </div>

        <p className="text-lg mb-4">
          It allows you to return multiple elements from a component without wrapping
          them inside an unnecessary HTML element.
        </p>

        <h3 className="text-xl font-semibold text-blue-700 mb-3">
          🧠 Example without Fragment:
        </h3>

        <pre className="bg-slate-800 text-slate-200 p-4 rounded-lg overflow-x-auto">
{`function Example() {
  return (
    <div>
      <h1>Hello</h1>
      <p>This is inside a div.</p>
    </div>
  );
}`}
        </pre>

        <p className="mt-4">
          👉 This adds an extra <code className="bg-gray-200 px-1 py-0.5 rounded">&lt;div&gt;</code> to the DOM unnecessarily.
        </p>
      </section>

      {/* SECTION 2 */}
      <section className="bg-white p-8 sm:p-10 rounded-xl shadow-lg my-8">

        <h2 className="text-2xl font-semibold text-blue-700 mb-3">
          2️⃣ Using Fragment (<code>&lt;&gt;&lt;/&gt;</code>)
        </h2>

        <p className="text-lg mb-4">
          With <b>Fragments</b>, you can group elements without creating an extra HTML node.
        </p>

        <h3 className="text-xl font-semibold text-blue-700 mb-3">
          ✅ Example using Short Syntax:
        </h3>

        <pre className="bg-slate-800 text-slate-200 p-4 rounded-lg overflow-x-auto">
{`function Example() {
  return (
    <>
      <h1>Hello</h1>
      <p>This is inside a Fragment.</p>
    </>
  );
}`}
        </pre>

        <div className="bg-blue-100 p-4 border-l-4 border-blue-500 rounded mt-4">
          <b>Result in DOM:</b> Only <code>&lt;h1&gt;</code> and <code>&lt;p&gt;</code> are rendered — no wrapper!
        </div>
      </section>

      {/* SECTION 3 */}
      <section className="bg-white p-8 sm:p-10 rounded-xl shadow-lg my-8">

        <h2 className="text-2xl font-semibold text-blue-700 mb-3">
          3️⃣ Why Use Fragments?
        </h2>

        <ul className="list-disc ml-6 text-lg space-y-2">
          <li>Avoid extra wrapper tags like <code>&lt;div&gt;</code>.</li>
          <li>Keeps DOM structure clean.</li>
          <li>Improves performance slightly.</li>
          <li>Required when returning multiple child elements.</li>
        </ul>

      </section>

      {/* SECTION 4 */}
      <section className="bg-white p-8 sm:p-10 rounded-xl shadow-lg my-8">

        <h2 className="text-2xl font-semibold text-blue-700 mb-3">
          4️⃣ Full Syntax of Fragments
        </h2>

        <p className="text-lg mb-4">React fragment syntax comes in two forms:</p>

        <table className="w-full border border-gray-300 border-collapse mb-6 text-lg">
          <thead>
            <tr className="bg-blue-50">
              <th className="border border-gray-300 p-2">Type</th>
              <th className="border border-gray-300 p-2">Syntax</th>
              <th className="border border-gray-300 p-2">Usage</th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td className="border border-gray-300 p-2 font-semibold">
                Short Syntax
              </td>
              <td className="border border-gray-300 p-2">
                <code className="bg-gray-100 px-1 py-0.5 rounded">&lt;&gt; ... &lt;/&gt;</code>
              </td>
              <td className="border border-gray-300 p-2">
                Most commonly used, clean and simple.
              </td>
            </tr>

            <tr>
              <td className="border border-gray-300 p-2 font-semibold">
                Full Syntax
              </td>
              <td className="border border-gray-300 p-2">
                <code className="bg-gray-100 px-1 py-0.5 rounded">
                  &lt;React.Fragment&gt; ... &lt;/React.Fragment&gt;
                </code>
              </td>
              <td className="border border-gray-300 p-2">
                Required when using <code>key</code> or attributes.
              </td>
            </tr>
          </tbody>
        </table>

        <h3 className="text-xl font-semibold text-blue-700 mb-3">🧩 Full Syntax Example:</h3>

        <pre className="bg-slate-800 text-slate-200 p-4 rounded-lg overflow-x-auto">
{`function List() {
  const items = ['Apple', 'Banana', 'Orange'];
  return (
    items.map((item, index) => (
      <React.Fragment key={index}>
        <h3>{item}</h3>
        <hr />
      </React.Fragment>
    ))
  );
}`}
        </pre>
      </section>

      {/* SECTION 5 */}
      <section className="bg-white p-8 sm:p-10 rounded-xl shadow-lg my-8">

        <h2 className="text-2xl font-semibold text-blue-700 mb-3">
          5️⃣ When to Use Fragments?
        </h2>

        <ul className="list-disc ml-6 text-lg space-y-2 mb-6">
          <li>When returning multiple elements from a component.</li>
          <li>When rendering list items or table rows.</li>
          <li>When avoiding unnecessary wrapper elements improves semantics.</li>
        </ul>

        <h3 className="text-xl font-semibold text-blue-700 mb-3">
          🧠 Example inside a table:
        </h3>

        <pre className="bg-slate-800 text-slate-200 p-4 rounded-lg overflow-x-auto">
{`function Table() {
  return (
    <table>
      <tbody>
        <>
          <tr><td>Row 1</td></tr>
          <tr><td>Row 2</td></tr>
        </>
      </tbody>
    </table>
  );
}`}
        </pre>

      </section>

      {/* FOOTER */}
      <footer className="text-center text-gray-600 text-sm mt-12">
        <p>
          📘 React Fragment Notes | Created by <b>Bhupendra Singh</b>
        </p>
      </footer>

    </div>
  );
};

export default Fragment;
