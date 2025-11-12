import React from "react";

const Tables = () => {
  return (
    <div className="min-h-screen w-full bg-[#f5f7fa] text-[#222] py-10 px-4 sm:px-8">
      <div className="w-full bg-white shadow-lg rounded-none p-8 sm:p-10 border-t-4 border-[#1a5276]">
        {/* Title */}
        <h1 className="text-4xl font-bold text-center text-[#1a5276] mb-8">
          📋 HTML — Tables
        </h1>

        {/* Introduction */}
        <p className="text-lg mb-4">
          In HTML, the <strong className="text-blue-600">&lt;table&gt;</strong>{" "}
          element is used to organize and display data in **rows and columns**.
          Tables are perfect for presenting structured information like student
          marks, price lists, or schedules.
        </p>

        <p className="text-lg mb-6">
          Each table is made up of table rows (
          <strong className="text-blue-600">&lt;tr&gt;</strong>), table headers (
          <strong className="text-blue-600">&lt;th&gt;</strong>), and table
          data cells (<strong className="text-blue-600">&lt;td&gt;</strong>).
        </p>

        <hr className="border-gray-300 my-8" />

        {/* Structure */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-4">
          🔹 Basic Table Structure
        </h2>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded-lg mb-6 overflow-x-auto">
{`<table border="1">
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
</table>`}
        </pre>

        {/* Live Example */}
        <div className="bg-[#eef5ff] border border-[#1a5276] p-6 rounded-lg mb-8 flex justify-center">
          <table className="border border-gray-400 border-collapse w-1/2 text-center">
            <thead className="bg-[#1a5276] text-white">
              <tr>
                <th className="border border-gray-400 p-2">Subject</th>
                <th className="border border-gray-400 p-2">Marks</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-gray-400 p-2">Math</td>
                <td className="border border-gray-400 p-2">95</td>
              </tr>
              <tr>
                <td className="border border-gray-400 p-2">Science</td>
                <td className="border border-gray-400 p-2">88</td>
              </tr>
              <tr>
                <td className="border border-gray-400 p-2">English</td>
                <td className="border border-gray-400 p-2">90</td>
              </tr>
            </tbody>
          </table>
        </div>

        <p className="text-lg mb-6">
          ✅ The <strong>&lt;th&gt;</strong> tag defines a header cell, and{" "}
          <strong>&lt;td&gt;</strong> defines a regular data cell.
        </p>

        <hr className="border-gray-300 my-8" />

        {/* Table Sections */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-4">
          🔹 Table Sections: &lt;thead&gt;, &lt;tbody&gt;, &lt;tfoot&gt;
        </h2>
        <p className="text-lg mb-4">
          HTML tables can be divided into 3 main sections for better structure
          and accessibility:
        </p>

        <ul className="list-disc list-inside ml-4 mb-6 text-lg">
          <li><strong>&lt;thead&gt;</strong> — Defines the header section.</li>
          <li><strong>&lt;tbody&gt;</strong> — Contains the main data rows.</li>
          <li><strong>&lt;tfoot&gt;</strong> — Contains footer or summary rows.</li>
        </ul>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded-lg mb-6 overflow-x-auto">
{`<table border="1">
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
</table>`}
        </pre>

        {/* Table with Footer Example */}
        <div className="bg-[#eef5ff] border border-[#1a5276] p-6 rounded-lg mb-8 flex justify-center">
          <table className="border border-gray-400 border-collapse w-1/2 text-center">
            <thead className="bg-[#1a5276] text-white">
              <tr>
                <th className="border border-gray-400 p-2">Item</th>
                <th className="border border-gray-400 p-2">Price</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-gray-400 p-2">Notebook</td>
                <td className="border border-gray-400 p-2">$2</td>
              </tr>
              <tr>
                <td className="border border-gray-400 p-2">Pencil</td>
                <td className="border border-gray-400 p-2">$1</td>
              </tr>
            </tbody>
            <tfoot className="bg-gray-200 font-semibold">
              <tr>
                <td className="border border-gray-400 p-2">Total</td>
                <td className="border border-gray-400 p-2">$3</td>
              </tr>
            </tfoot>
          </table>
        </div>

        <hr className="border-gray-300 my-8" />

        {/* Table Attributes */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-4">
          🔹 Common Table Attributes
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
              <td className="border p-2">border</td>
              <td className="border p-2">Adds a border to the table</td>
              <td className="border p-2">&lt;table border="1"&gt;</td>
            </tr>
            <tr>
              <td className="border p-2">cellpadding</td>
              <td className="border p-2">Adds space inside cells</td>
              <td className="border p-2">&lt;table cellpadding="5"&gt;</td>
            </tr>
            <tr>
              <td className="border p-2">cellspacing</td>
              <td className="border p-2">Adds space between cells</td>
              <td className="border p-2">&lt;table cellspacing="5"&gt;</td>
            </tr>
            <tr>
              <td className="border p-2">width</td>
              <td className="border p-2">Sets table width</td>
              <td className="border p-2">&lt;table width="80%"&gt;</td>
            </tr>
          </tbody>
        </table>

        <hr className="border-gray-300 my-8" />

        {/* Rowspan and Colspan */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-4">
          🔹 Merging Cells — Rowspan & Colspan
        </h2>

        <p className="text-lg mb-4">
          The attributes <strong>rowspan</strong> and{" "}
          <strong>colspan</strong> merge table cells vertically or horizontally.
        </p>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded-lg mb-6 overflow-x-auto">
{`<table border="1">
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
</table>`}
        </pre>

        {/* Live Example with Rowspan/Colspan */}
        <div className="bg-[#eef5ff] border border-[#1a5276] p-6 rounded-lg mb-8 flex justify-center">
          <table className="border border-gray-400 border-collapse text-center">
            <thead className="bg-[#1a5276] text-white">
              <tr>
                <th className="border border-gray-400 p-2" rowSpan="2">
                  Name
                </th>
                <th className="border border-gray-400 p-2" colSpan="2">
                  Marks
                </th>
              </tr>
              <tr>
                <th className="border border-gray-400 p-2">Math</th>
                <th className="border border-gray-400 p-2">Science</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-gray-400 p-2">Riya</td>
                <td className="border border-gray-400 p-2">90</td>
                <td className="border border-gray-400 p-2">85</td>
              </tr>
              <tr>
                <td className="border border-gray-400 p-2">Aarav</td>
                <td className="border border-gray-400 p-2">95</td>
                <td className="border border-gray-400 p-2">89</td>
              </tr>
            </tbody>
          </table>
        </div>

        <hr className="border-gray-300 my-8" />

        {/* Summary */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">📋 Summary</h2>
        <ul className="list-disc list-inside ml-4 mb-6 text-lg">
          <li>
            Tables organize data into rows (<strong>&lt;tr&gt;</strong>) and
            columns (<strong>&lt;td&gt;</strong> / <strong>&lt;th&gt;</strong>).
          </li>
          <li>
            Use <strong>&lt;thead&gt;</strong>, <strong>&lt;tbody&gt;</strong>,
            and <strong>&lt;tfoot&gt;</strong> for structure.
          </li>
          <li>
            Use <strong>rowspan</strong> and <strong>colspan</strong> to merge
            cells.
          </li>
          <li>
            Avoid using tables for layout — use them only for **tabular data**.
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

export default Tables;
