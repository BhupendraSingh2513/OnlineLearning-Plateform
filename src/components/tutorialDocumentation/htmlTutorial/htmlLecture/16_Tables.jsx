import React, { useContext } from "react";
import { ThemeContext } from "../../../../contexts/ThemeContext";

const Tables = () => {
  const { darkMode } = useContext(ThemeContext);

  return (
    <div
      className={`min-h-screen w-full py-10 px-4 sm:px-8 transition-all duration-300 ${
        darkMode ? "bg-gray-900 text-gray-100" : "bg-[#f5f7fa] text-[#222]"
      }`}
    >
      <div
        className={`w-full shadow-lg rounded-none p-8 sm:p-10 border-t-4 transition-all duration-300 ${
          darkMode
            ? "bg-gray-800 border-blue-400"
            : "bg-white border-[#1a5276]"
        }`}
      >
        {/* Title */}
        <h1
          className={`text-4xl font-bold text-center mb-8 ${
            darkMode ? "text-blue-300" : "text-[#1a5276]"
          }`}
        >
          📋 HTML — Tables
        </h1>

        {/* Introduction */}
        <p className="text-lg mb-4">
          In HTML, the <strong>&lt;table&gt;</strong> element is used to organize
          and display data in <strong>rows and columns</strong>. Tables are great
          for showing structured information like student marks, price lists, or
          schedules.
        </p>

        <p className="text-lg mb-6">
          A table contains rows (<strong>&lt;tr&gt;</strong>), header cells (
          <strong>&lt;th&gt;</strong>), and data cells (
          <strong>&lt;td&gt;</strong>).
        </p>

        <hr className="my-8 border-gray-300 dark:border-gray-600" />

        {/* Basic Table Structure */}
        <h2
          className={`text-2xl font-semibold mb-4 ${
            darkMode ? "text-blue-300" : "text-[#0d47a1]"
          }`}
        >
          🔹 Basic Table Structure
        </h2>

        <pre
          className={`p-5 rounded-lg mb-6 overflow-x-auto border transition-all ${
            darkMode
              ? "bg-gray-800 border-gray-700 text-pink-300"
              : "bg-gray-100 border-gray-300 text-[#d63384]"
          }`}
        >{`<table border="1">
  <tr>
    <th>Subject</th>
    <th>Marks</th>
  </tr>
  <tr>
    <td>Math</td>
    <td>95</td>
  </tr>
  <tr>
    <td>Science</td>
    <td>88</td>
  </tr>
</table>`}</pre>

        {/* Live Example */}
        <div
          className={`p-6 rounded-lg mb-8 flex justify-center border transition-all ${
            darkMode
              ? "bg-gray-800 border-blue-400"
              : "bg-[#eef5ff] border-[#1a5276]"
          }`}
        >
          <table
            className={`border border-collapse w-1/2 text-center ${
              darkMode ? "border-gray-600" : "border-gray-400"
            }`}
          >
            <thead
              className={`${
                darkMode ? "bg-blue-600" : "bg-[#1a5276]"
              } text-white`}
            >
              <tr>
                <th className="border p-2">Subject</th>
                <th className="border p-2">Marks</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["Math", 95],
                ["Science", 88],
                ["English", 90],
              ].map(([sub, mark], i) => (
                <tr key={i}>
                  <td
                    className={`border p-2 ${
                      darkMode ? "border-gray-600" : "border-gray-400"
                    }`}
                  >
                    {sub}
                  </td>
                  <td
                    className={`border p-2 ${
                      darkMode ? "border-gray-600" : "border-gray-400"
                    }`}
                  >
                    {mark}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="text-lg mb-6">
          ✔ <strong>&lt;th&gt;</strong> creates a header cell, while{" "}
          <strong>&lt;td&gt;</strong> creates a data cell.
        </p>

        <hr className="my-8 border-gray-300 dark:border-gray-600" />

        {/* Table Sections */}
        <h2
          className={`text-2xl font-semibold mb-4 ${
            darkMode ? "text-blue-300" : "text-[#0d47a1]"
          }`}
        >
          🔹 Table Sections: &lt;thead&gt;, &lt;tbody&gt;, &lt;tfoot&gt;
        </h2>

        <p className="text-lg mb-4">
          Tables can be divided into 3 meaningful sections for readability and
          accessibility:
        </p>

        <ul className="list-disc list-inside ml-4 mb-6 text-lg">
          <li>
            <strong>&lt;thead&gt;</strong> — Table header section.
          </li>
          <li>
            <strong>&lt;tbody&gt;</strong> — Main content rows.
          </li>
          <li>
            <strong>&lt;tfoot&gt;</strong> — Footer or summary rows.
          </li>
        </ul>

        <pre
          className={`p-5 rounded-lg mb-6 overflow-x-auto border ${
            darkMode
              ? "bg-gray-800 border-gray-700 text-pink-300"
              : "bg-gray-100 border-gray-300 text-[#d63384]"
          }`}
        >{`<table border="1">
  <thead>
    <tr><th>Item</th><th>Price</th></tr>
  </thead>
  <tbody>
    <tr><td>Notebook</td><td>$2</td></tr>
    <tr><td>Pencil</td><td>$1</td></tr>
  </tbody>
  <tfoot>
    <tr><td>Total</td><td>$3</td></tr>
  </tfoot>
</table>`}</pre>

        {/* Live Example */}
        <div
          className={`p-6 rounded-lg mb-8 flex justify-center border ${
            darkMode
              ? "bg-gray-800 border-blue-400"
              : "bg-[#eef5ff] border-[#1a5276]"
          }`}
        >
          <table
            className={`border border-collapse w-1/2 text-center ${
              darkMode ? "border-gray-600" : "border-gray-400"
            }`}
          >
            <thead
              className={`${
                darkMode ? "bg-blue-600" : "bg-[#1a5276]"
              } text-white`}
            >
              <tr>
                <th className="border p-2">Item</th>
                <th className="border p-2">Price</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border p-2">Notebook</td>
                <td className="border p-2">$2</td>
              </tr>
              <tr>
                <td className="border p-2">Pencil</td>
                <td className="border p-2">$1</td>
              </tr>
            </tbody>
            <tfoot
              className={`font-semibold ${
                darkMode ? "bg-gray-700" : "bg-gray-200"
              }`}
            >
              <tr>
                <td className="border p-2">Total</td>
                <td className="border p-2">$3</td>
              </tr>
            </tfoot>
          </table>
        </div>

        <hr className="my-8 border-gray-300 dark:border-gray-600" />

        {/* Attributes Table */}
        <h2
          className={`text-2xl font-semibold mb-4 ${
            darkMode ? "text-blue-300" : "text-[#0d47a1]"
          }`}
        >
          🔹 Common Table Attributes
        </h2>

        <table
          className={`w-full border-collapse text-center text-sm sm:text-base mb-8 border ${
            darkMode ? "border-gray-600" : "border-gray-300"
          }`}
        >
          <thead
            className={`text-white ${
              darkMode ? "bg-blue-600" : "bg-[#1a5276]"
            }`}
          >
            <tr>
              <th className="border p-2">Attribute</th>
              <th className="border p-2">Description</th>
              <th className="border p-2">Example</th>
            </tr>
          </thead>
          <tbody>
            {[
              ["border", "Adds border to table", `<table border="1">`],
              ["cellpadding", "Space inside cells", `<table cellpadding="5">`],
              ["cellspacing", "Space between cells", `<table cellspacing="5">`],
              ["width", "Table width", `<table width="80%">`],
            ].map(([attr, desc, ex], i) => (
              <tr key={i}>
                <td className="border p-2">{attr}</td>
                <td className="border p-2">{desc}</td>
                <td className="border p-2">{ex}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <hr className="my-8 border-gray-300 dark:border-gray-600" />

        {/* Rowspan and Colspan */}
        <h2
          className={`text-2xl font-semibold mb-4 ${
            darkMode ? "text-blue-300" : "text-[#0d47a1]"
          }`}
        >
          🔹 Merging Cells — Rowspan & Colspan
        </h2>

        <p className="text-lg mb-4">
          <strong>rowspan</strong> merges cells vertically, while{" "}
          <strong>colspan</strong> merges them horizontally.
        </p>

        <pre
          className={`p-5 rounded-lg mb-6 overflow-x-auto border ${
            darkMode
              ? "bg-gray-800 border-gray-700 text-pink-300"
              : "bg-gray-100 border-gray-300 text-[#d63384]"
          }`}
        >{`<table border="1">
  <tr>
    <th rowspan="2">Name</th>
    <th colspan="2">Marks</th>
  </tr>
  <tr>
    <th>Math</th>
    <th>Science</th>
  </tr>
  <tr>
    <td>Riya</td>
    <td>90</td>
    <td>85</td>
  </tr>
</table>`}</pre>

        {/* Live Example */}
        <div
          className={`p-6 rounded-lg mb-8 flex justify-center border ${
            darkMode
              ? "bg-gray-800 border-blue-400"
              : "bg-[#eef5ff] border-[#1a5276]"
          }`}
        >
          <table
            className={`border border-collapse text-center ${
              darkMode ? "border-gray-600" : "border-gray-400"
            }`}
          >
            <thead
              className={`text-white ${
                darkMode ? "bg-blue-600" : "bg-[#1a5276]"
              }`}
            >
              <tr>
                <th rowSpan="2" className="border p-2">
                  Name
                </th>
                <th colSpan="2" className="border p-2">
                  Marks
                </th>
              </tr>
              <tr>
                <th className="border p-2">Math</th>
                <th className="border p-2">Science</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["Riya", 90, 85],
                ["Aarav", 95, 89],
              ].map(([name, m, s], i) => (
                <tr key={i}>
                  <td className="border p-2">{name}</td>
                  <td className="border p-2">{m}</td>
                  <td className="border p-2">{s}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <hr className="my-8 border-gray-300 dark:border-gray-600" />

        {/* Summary */}
        <h2
          className={`text-2xl font-semibold mb-3 ${
            darkMode ? "text-blue-300" : "text-[#0d47a1]"
          }`}
        >
          📋 Summary
        </h2>

        <ul className="list-disc list-inside ml-4 mb-6 text-lg">
          <li>Tables display structured data in rows and columns.</li>
          <li>
            Use <strong>thead</strong>, <strong>tbody</strong>, and{" "}
            <strong>tfoot</strong> to improve structure.
          </li>
          <li>
            Use <strong>rowspan</strong> & <strong>colspan</strong> for merging
            cells.
          </li>
          <li>Avoid using tables for page layout — use CSS instead.</li>
        </ul>

        {/* Footer */}
        <footer className="text-center text-sm mt-10">
          <p>
            <strong className="text-blue-500">Author:</strong> Bhupendra Singh
            <br />
            <strong className="text-blue-500">Upload Date:</strong> November
            2025
          </p>
        </footer>
      </div>
    </div>
  );
};

export default Tables;
