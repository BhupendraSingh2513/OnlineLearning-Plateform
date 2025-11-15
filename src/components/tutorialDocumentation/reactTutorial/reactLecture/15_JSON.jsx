import React from "react";

export default function Json() {
  return (
    <div className="bg-gray-50 min-h-screen p-6 text-gray-800">
      <h1 className="text-3xl font-bold text-center text-blue-600 border-b-2 border-blue-400 pb-2">
        📘 JSON Data in React
      </h1>

      {/* Section 1 */}
      <section className="bg-white p-6 mt-6 shadow-md rounded-xl">
        <h2 className="text-2xl font-semibold text-blue-500">1️⃣ Introduction to JSON</h2>
        <div className="bg-blue-100 p-4 rounded-md border-l-4 border-blue-500 mt-3">
          <b>JSON</b> stands for <b>JavaScript Object Notation</b>.
          It is a lightweight format used for <b>storing and exchanging data</b>.
        </div>

        <h3 className="text-lg font-semibold mt-4">💡 Key Features:</h3>
        <ul className="list-disc ml-6">
          <li>Simple and human-readable format</li>
          <li>Text-based and lightweight</li>
          <li>Supports objects and arrays</li>
          <li>Language-independent</li>
        </ul>

        <h3 className="text-lg font-semibold mt-4">🧠 Example JSON:</h3>
        <pre className="bg-slate-800 text-gray-200 p-4 rounded-lg overflow-x-auto">
{`{
  "name": "Bhupendra Singh",
  "age": 22,
  "skills": ["React", "Node.js", "Python"],
  "isActive": true
}`}
        </pre>
      </section>

      {/* Section 2 */}
      <section className="bg-white p-6 mt-6 shadow-md rounded-xl">
        <h2 className="text-2xl font-semibold text-blue-500">2️⃣ JSON Structure</h2>

        <table className="w-full border-collapse mt-4">
          <thead>
            <tr className="bg-blue-50">
              <th className="border p-2 font-semibold">Component</th>
              <th className="border p-2 font-semibold">Description</th>
              <th className="border p-2 font-semibold">Example</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border p-2">Object</td>
              <td className="border p-2">Key-value pairs inside <code>{`{}`}</code></td>
              <td className="border p-2"><code>{`{"name": "Aadi", "age": 20}`}</code></td>
            </tr>
            <tr>
              <td className="border p-2">Array</td>
              <td className="border p-2">Ordered list inside <code>[ ]</code></td>
              <td className="border p-2"><code>{`["React", "HTML", "CSS"]`}</code></td>
            </tr>
            <tr>
              <td className="border p-2">Value</td>
              <td className="border p-2">string, number, boolean, array, object</td>
              <td className="border p-2"><code>"Aadi", 21, true</code></td>
            </tr>
          </tbody>
        </table>
      </section>

      {/* Section 3 */}
      <section className="bg-white p-6 mt-6 shadow-md rounded-xl">
        <h2 className="text-2xl font-semibold text-blue-500">3️⃣ Using JSON Data in React</h2>

        <div className="bg-blue-100 p-4 rounded-md border-l-4 border-blue-500 mt-3">
          React uses JSON for API data — stored using <code>useState()</code> and displayed using <code>map()</code>.
        </div>

        <h3 className="text-lg font-semibold mt-4">Example: Fetching JSON Data</h3>
        <pre className="bg-slate-800 text-gray-200 p-4 rounded-lg overflow-x-auto">
{`import React, { useEffect, useState } from "react";

function UsersList() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then(res => res.json())
      .then(data => setUsers(data));
  }, []);

  return (
    <div>
      <h2>User List</h2>
      <ul>
        {users.map(user => (
          <li key={user.id}>{user.name} - {user.email}</li>
        ))}
      </ul>
    </div>
  );
}

export default UsersList;`}
        </pre>
      </section>

      {/* Section 4 */}
      <section className="bg-white p-6 mt-6 shadow-md rounded-xl">
        <h2 className="text-2xl font-semibold text-blue-500">4️⃣ Converting JSON in JavaScript</h2>

        <div className="bg-blue-100 p-4 rounded-md border-l-4 border-blue-500 mt-3">
          Convert JSON ↔ JavaScript objects using <code>JSON.stringify()</code> and <code>JSON.parse()</code>.
        </div>

        <table className="w-full border-collapse mt-4">
          <thead className="bg-blue-50">
            <tr>
              <th className="border p-2">Method</th>
              <th className="border p-2">Purpose</th>
              <th className="border p-2">Example</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border p-2"><code>JSON.stringify()</code></td>
              <td className="border p-2">JS object ➝ JSON string</td>
              <td className="border p-2">
                <pre>{`const obj = { name: "Aadi", age: 21 };
const json = JSON.stringify(obj);`}</pre>
              </td>
            </tr>

            <tr>
              <td className="border p-2"><code>JSON.parse()</code></td>
              <td className="border p-2">JSON string ➝ JS object</td>
              <td className="border p-2">
                <pre>{`const json = '{"name":"Aadi","age":21}';
const obj = JSON.parse(json);`}</pre>
              </td>
            </tr>
          </tbody>
        </table>
      </section>

      {/* Section 5 */}
      <section className="bg-white p-6 mt-6 shadow-md rounded-xl">
        <h2 className="text-2xl font-semibold text-blue-500">5️⃣ Rendering JSON Data Dynamically</h2>

        <h3 className="text-lg font-semibold mt-4">Example: Local JSON Array</h3>

        <pre className="bg-slate-800 text-gray-200 p-4 rounded-lg overflow-x-auto">
{`const students = [
  { id: 1, name: "Aman", course: "React" },
  { id: 2, name: "Bhupendra", course: "Node.js" },
  { id: 3, name: "Priya", course: "Python" }
];

function StudentsList() {
  return (
    <div>
      <h2>Student Data</h2>
      <table>
        <thead>
          <tr><th>ID</th><th>Name</th><th>Course</th></tr>
        </thead>
        <tbody>
          {students.map((s) => (
            <tr key={s.id}>
              <td>{s.id}</td>
              <td>{s.name}</td>
              <td>{s.course}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}`}
        </pre>
      </section>

      {/* Section 6 */}
      <section className="bg-white p-6 mt-6 shadow-md rounded-xl">
        <h2 className="text-2xl font-semibold text-blue-500">6️⃣ JSON vs JavaScript Object</h2>

        <table className="w-full border-collapse mt-4">
          <thead className="bg-blue-50">
            <tr>
              <th className="border p-2">Aspect</th>
              <th className="border p-2">JSON</th>
              <th className="border p-2">JavaScript Object</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border p-2">Format</td>
              <td className="border p-2">String</td>
              <td className="border p-2">In-memory object</td>
            </tr>
            <tr>
              <td className="border p-2">Data Types</td>
              <td className="border p-2">Limited</td>
              <td className="border p-2">Unlimited (functions, symbols)</td>
            </tr>
            <tr>
              <td className="border p-2">Usage</td>
              <td className="border p-2">API, storage</td>
              <td className="border p-2">Program logic</td>
            </tr>
            <tr>
              <td className="border p-2">Conversion</td>
              <td className="border p-2">Needs parse/stringify</td>
              <td className="border p-2">No conversion</td>
            </tr>
          </tbody>
        </table>
      </section>

      {/* Section 7 */}
      <section className="bg-white p-6 mt-6 shadow-md rounded-xl mb-10">
        <h2 className="text-2xl font-semibold text-blue-500">7️⃣ Summary</h2>

        <ul className="list-disc ml-6">
          <li>JSON = lightweight data exchange format</li>
          <li>Use fetch/axios to load JSON</li>
          <li>Convert using parse/stringify</li>
          <li>Render using map() in React</li>
        </ul>

        <div className="bg-blue-100 p-4 rounded-md border-l-4 border-blue-500 mt-3">
          <b>Remember:</b> JSON is data, not code — React uses JSON to display dynamic content.
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center text-gray-500 mt-6">
        🧠 Created by <b>Bhupendra Singh</b> | JSON Data in React Notes
      </footer>
    </div>
  );
}
