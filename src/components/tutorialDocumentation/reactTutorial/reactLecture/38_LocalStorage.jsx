import React from "react";

function LocalStorage() {
  return (
    <div className="w-full min-h-screen bg-gray-50 px-4 md:px-10 py-10 text-gray-800">
      <h1 className="text-3xl md:text-4xl font-bold text-center text-blue-700 border-b-4 border-blue-500 pb-2 mb-10">
        📦 localStorage in React (Notes + Example)
      </h1>

      {/* SECTION 1 */}
      <section className="bg-white p-6 rounded-xl shadow mb-8">
        <h2 className="text-2xl font-semibold text-blue-600 mb-4">
          1️⃣ What is localStorage?
        </h2>
        <div className="bg-blue-100 p-4 border-l-4 border-blue-500 rounded mb-4">
          <b>localStorage</b> is a browser API that stores data permanently (until
          cleared). It stores key-value pairs as strings.
        </div>
        <ul className="list-disc ml-6 space-y-1">
          <li>Data stays after reload or browser restart</li>
          <li>Only stores strings (objects must be JSON.stringify)</li>
          <li>Used for: Theme, Preferences, Cart, Login session</li>
        </ul>
      </section>

      {/* SECTION 2 */}
      <section className="bg-white p-6 rounded-xl shadow mb-8">
        <h2 className="text-2xl font-semibold text-blue-600 mb-4">
          2️⃣ localStorage Methods
        </h2>
        <table className="w-full border text-left">
          <thead className="bg-blue-100">
            <tr>
              <th className="border p-2">Method</th>
              <th className="border p-2">Description</th>
              <th className="border p-2">Example</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border p-2">setItem(key, value)</td>
              <td className="border p-2">Store data</td>
              <td className="border p-2">
                localStorage.setItem("name", "Bhupendra")
              </td>
            </tr>
            <tr>
              <td className="border p-2">getItem(key)</td>
              <td className="border p-2">Retrieve data</td>
              <td className="border p-2">
                localStorage.getItem("name")
              </td>
            </tr>
            <tr>
              <td className="border p-2">removeItem(key)</td>
              <td className="border p-2">Delete one item</td>
              <td className="border p-2">
                localStorage.removeItem("name")
              </td>
            </tr>
            <tr>
              <td className="border p-2">clear()</td>
              <td className="border p-2">Remove all localStorage data</td>
              <td className="border p-2">localStorage.clear()</td>
            </tr>
          </tbody>
        </table>
      </section>

      {/* SECTION 3 */}
      <section className="bg-white p-6 rounded-xl shadow mb-8">
        <h2 className="text-2xl font-semibold text-blue-600 mb-4">
          3️⃣ Handling Objects / Arrays
        </h2>

        <pre className="bg-gray-900 text-gray-200 p-4 rounded overflow-x-auto">
{`// Save object
const user = { name: "Bhupendra", age: 22 };
localStorage.setItem("user", JSON.stringify(user));

// Get object
const stored = JSON.parse(localStorage.getItem("user"));
console.log(stored.name);`}
        </pre>
      </section>

      {/* SECTION 4 */}
      <section className="bg-white p-6 rounded-xl shadow mb-8">
        <h2 className="text-2xl font-semibold text-blue-600 mb-4">
          4️⃣ React Example: Save & Retrieve
        </h2>

        <pre className="bg-gray-900 text-gray-200 p-4 rounded overflow-x-auto">
{`// LocalStorageExample.jsx
import React, { useState, useEffect } from "react";

function LocalStorageExample() {
  const [name, setName] = useState("");

  useEffect(() => {
    const savedName = localStorage.getItem("username");
    if (savedName) setName(savedName);
  }, []);

  useEffect(() => {
    if (name) localStorage.setItem("username", name);
  }, [name]);

  const clearStorage = () => {
    localStorage.removeItem("username");
    setName("");
  };

  return (
    <div>
      <input value={name} onChange={(e) => setName(e.target.value)} />
      <button onClick={clearStorage}>Clear</button>
    </div>
  );
}

export default LocalStorageExample;`}
        </pre>
      </section>

      {/* SECTION 5 */}
      <section className="bg-white p-6 rounded-xl shadow mb-8">
        <h2 className="text-2xl font-semibold text-blue-600 mb-4">
          5️⃣ Mini Project — Persistent Theme Toggle 🌙☀️
        </h2>

        <pre className="bg-gray-900 text-gray-200 p-4 rounded overflow-x-auto">
{`// ThemeToggle.jsx
import React, { useState, useEffect } from "react";

function ThemeToggle() {
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    const saved = localStorage.getItem("theme");
    if (saved) setTheme(saved);
  }, []);

  useEffect(() => {
    document.body.className =
      theme === "dark" ? "bg-black text-white" : "bg-white text-black";
    localStorage.setItem("theme", theme);
  }, [theme]);

  return (
    <button onClick={() => setTheme(theme === "light" ? "dark" : "light")}>
      Toggle
    </button>
  );
}

export default ThemeToggle;`}
        </pre>
      </section>

      {/* SECTION 6 */}
      <section className="bg-white p-6 rounded-xl shadow mb-8">
        <h2 className="text-2xl font-semibold text-blue-600 mb-4">
          6️⃣ Common Use Cases
        </h2>

        <ul className="list-disc ml-6 space-y-1">
          <li>Save login/session tokens</li>
          <li>Theme preference</li>
          <li>Cart items in shopping apps</li>
          <li>Caching API data</li>
        </ul>
      </section>

      {/* SECTION 7 */}
      <section className="bg-white p-6 rounded-xl shadow mb-8">
        <h2 className="text-2xl font-semibold text-blue-600 mb-4">
          7️⃣ Advantages & Limitations
        </h2>

        <table className="w-full border text-left">
          <thead className="bg-blue-100">
            <tr>
              <th className="border p-2 w-1/2">Advantages ✅</th>
              <th className="border p-2 w-1/2">Limitations ⚠️</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border p-2">Persists after page refresh</td>
              <td className="border p-2">Not secure (JavaScript accessible)</td>
            </tr>
            <tr>
              <td className="border p-2">Simple to use</td>
              <td className="border p-2">Only stores strings</td>
            </tr>
            <tr>
              <td className="border p-2">No expiration</td>
              <td className="border p-2">5MB storage limit</td>
            </tr>
          </tbody>
        </table>
      </section>

      <footer className="text-center text-gray-600 mt-10">
        🧠 Created by <b>Bhupendra Singh</b> | React Notes — localStorage
      </footer>
    </div>
  );
}

export default LocalStorage;
