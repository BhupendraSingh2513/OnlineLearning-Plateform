import React from "react";

const DOM2 = () => {
  return (
    <div className="min-h-screen w-full bg-[#f5f7fa] text-[#222] py-10 px-6">
      <div className="w-full bg-white shadow-lg rounded-none sm:rounded-xl p-10 sm:p-12 border-t-4 border-[#1a5276] leading-relaxed">
        
        <h1 className="text-3xl sm:text-4xl font-bold text-center text-[#1a5276] mb-6">
          📘 DOM (Document Object Model) in JavaScript
        </h1>

        <p className="text-lg mb-6">
          The <strong className="text-blue-600">DOM</strong> represents the structure of a web page
          and allows JavaScript to access and manipulate HTML elements dynamically.
        </p>

        <hr className="border-gray-300 my-8" />

        {/* Selectors Section */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-4">🔹 Selectors in DOM</h2>
        <p className="text-lg mb-4">
          To interact with the DOM, JavaScript provides several ways to select elements:
        </p>

        {/* Basic Selectors */}
        <section className="mt-6">
          <h3 className="text-xl text-[#0d47a1] font-semibold mb-2">1️⃣ Basic Selectors</h3>

          {/* By ID */}
          <div className="bg-white rounded-xl p-6 shadow-md mb-6 border border-gray-200">
            <h4 className="text-lg text-[#1a5276] font-semibold mb-2">Select by ID</h4>
            <p className="text-lg">
              The <code className="bg-gray-100 text-red-600 px-2 py-0.5 rounded">getElementById()</code>{" "}
              method selects an element using its unique <code>id</code> attribute.
            </p>
            <p className="text-lg mt-2">
              <strong>Syntax:</strong>{" "}
              <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">
                document.getElementById("id_name");
              </code>
            </p>
            <pre className="bg-[#272822] text-[#f8f8f2] rounded-lg p-4 mt-3 text-sm overflow-x-auto">
{`<h1 id="title">Hello</h1>
<script>
  let heading = document.getElementById("title");
  heading.style.color = "pink";
</script>`}
            </pre>
          </div>

          {/* By Class */}
          <div className="bg-white rounded-xl p-6 shadow-md mb-6 border border-gray-200">
            <h4 className="text-lg text-[#1a5276] font-semibold mb-2">Select by Class Name</h4>
            <p className="text-lg">
              The{" "}
              <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">
                getElementsByClassName()
              </code>{" "}
              method selects all elements with a specific class name and returns a{" "}
              <strong className="text-blue-600">live HTMLCollection</strong>.
            </p>
            <pre className="bg-[#272822] text-[#f8f8f2] rounded-lg p-4 mt-3 text-sm overflow-x-auto">
{`<p class="para">First</p>
<p class="para">Second</p>
<script>
  let tag = document.getElementsByClassName("para");
  tag[0].style.color = "blue";
  tag[1].style.color = "red";
</script>`}
            </pre>
          </div>

          {/* By Tag */}
          <div className="bg-white rounded-xl p-6 shadow-md mb-6 border border-gray-200">
            <h4 className="text-lg text-[#1a5276] font-semibold mb-2">Select by Tag Name</h4>
            <p className="text-lg">
              The{" "}
              <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">
                getElementsByTagName()
              </code>{" "}
              method selects elements by their tag name.
            </p>
            <pre className="bg-[#272822] text-[#f8f8f2] rounded-lg p-4 mt-3 text-sm overflow-x-auto">
{`<p>First</p>
<p>Second</p>
<script>
  let tag = document.getElementsByTagName("p");
  tag[0].style.color = "tan";
  tag[1].style.color = "orange";
</script>`}
            </pre>
          </div>
        </section>

        {/* Modern Query Selectors */}
        <section className="mt-8">
          <h3 className="text-xl text-[#0d47a1] font-semibold mb-3">
            2️⃣ Modern Query Selectors
          </h3>

          {/* querySelector */}
          <div className="bg-white rounded-xl p-6 shadow-md mb-6 border border-gray-200">
            <h4 className="text-lg text-[#1a5276] mb-2">
              Select by ID – <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">querySelector()</code>
            </h4>
            <p className="text-lg">
              Selects the <strong className="text-blue-600">first</strong> element matching a CSS selector.
            </p>
            <pre className="bg-[#272822] text-[#f8f8f2] rounded-lg p-4 mt-3 text-sm overflow-x-auto">
{`<h1 id="one">Hello AI</h1>
<script>
  let h1 = document.querySelector("#one");
  h1.style.color = "red";
</script>`}
            </pre>
          </div>

          {/* querySelectorAll */}
          <div className="bg-white rounded-xl p-6 shadow-md mb-6 border border-gray-200">
            <h4 className="text-lg text-[#1a5276] mb-2">
              Select All – <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">querySelectorAll()</code>
            </h4>
            <p className="text-lg">
              Selects all matching elements and returns a <strong className="text-blue-600">NodeList</strong>.
            </p>
            <pre className="bg-[#272822] text-[#f8f8f2] rounded-lg p-4 mt-3 text-sm overflow-x-auto">
{`<p>First</p>
<p>Second</p>
<script>
  let p = document.querySelectorAll("p");
  p[0].style.color = "yellow";
  p[1].style.color = "red";
</script>`}
            </pre>
          </div>
        </section>

        <hr className="border-gray-300 my-8" />

        {/* NodeList */}
        <section>
          <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">🔹 NodeList</h2>
          <p className="text-lg mb-4">
            A <strong className="text-blue-600">NodeList</strong> is a collection of nodes (elements, text nodes, etc.).
            It can be <strong className="text-blue-600">live</strong> or <strong className="text-blue-600">static</strong>.
          </p>
          <ul className="list-disc list-inside ml-4 mb-6 text-lg">
            <li>
              <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">
                getElementsByClassName()
              </code>{" "}
              → Live NodeList
            </li>
            <li>
              <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">
                querySelectorAll()
              </code>{" "}
              → Static NodeList
            </li>
          </ul>
        </section>

        <hr className="border-gray-300 my-8" />

        {/* HTMLCollection */}
        <section>
          <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">🔹 HTMLCollection</h2>
          <p className="text-lg mb-4">
            An <strong className="text-blue-600">HTMLCollection</strong> is a live collection of HTML
            elements that updates when the document changes.
          </p>
          <ul className="list-disc list-inside ml-4 mb-6 text-lg">
            <li>
              Returned by{" "}
              <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">
                getElementsByTagName()
              </code>{" "}
              and{" "}
              <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">
                getElementsByClassName()
              </code>
              .
            </li>
            <li>Does not support <code>forEach()</code> directly.</li>
          </ul>
        </section>

        <hr className="border-gray-300 my-8" />

        {/* Difference Tables */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🔹 Difference between NodeList and HTMLCollection
        </h2>
        <div className="overflow-x-auto mb-8">
          <table className="w-full border border-gray-300 text-left text-sm sm:text-base">
            <thead>
              <tr className="bg-[#1a5276] text-white">
                <th className="p-3 border">NodeList</th>
                <th className="p-3 border">HTMLCollection</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border p-3">Can contain element nodes, text nodes, or comments.</td>
                <td className="border p-3">Contains only element nodes.</td>
              </tr>
              <tr>
                <td className="border p-3">Can be live or static.</td>
                <td className="border p-3">Always live.</td>
              </tr>
              <tr>
                <td className="border p-3">Supports forEach() method.</td>
                <td className="border p-3">Does not support forEach() directly.</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🔹 Difference between innerText, textContent, and innerHTML
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full border border-gray-300 text-left text-sm sm:text-base">
            <thead>
              <tr className="bg-[#1a5276] text-white">
                <th className="p-3 border">Property</th>
                <th className="p-3 border">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border p-3 font-semibold">innerText</td>
                <td className="border p-3">Gets/sets only visible text (ignores hidden elements).</td>
              </tr>
              <tr>
                <td className="border p-3 font-semibold">textContent</td>
                <td className="border p-3">
                  Gets/sets all text content, including hidden text (no HTML tags).
                </td>
              </tr>
              <tr>
                <td className="border p-3 font-semibold">innerHTML</td>
                <td className="border p-3">
                  Gets/sets HTML markup (includes tags and structure).
                </td>
              </tr>
            </tbody>
          </table>
        </div>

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

export default DOM2;
