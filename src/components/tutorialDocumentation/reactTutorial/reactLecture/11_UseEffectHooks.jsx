import React from "react";

const UseEffect = () => {
  return (
    <div className="min-h-screen bg-[#f9fafb] text-[#1f2937] py-10 px-6 leading-relaxed">

      {/* TITLE */}
      <h1 className="text-3xl sm:text-4xl font-bold text-center text-[#2563eb] border-b-4 border-[#3b82f6] pb-2 mb-10">
        React <code>useEffect()</code> Hook Notes
      </h1>

      {/* INTRODUCTION */}
      <section className="bg-white p-6 rounded-xl shadow mb-10">
        <h2 className="text-2xl font-semibold mb-3">1️⃣ Introduction</h2>
        <div className="bg-[#dbeafe] p-4 rounded border-l-4 border-[#3b82f6] mb-4">
          The <b>useEffect</b> hook lets you perform <b>side effects</b> in
          functional components — things that happen outside the React rendering process.
        </div>
        <p className="text-lg">
          It replaces lifecycle methods like{" "}
          <code className="bg-gray-200 px-1 rounded">componentDidMount</code>,{" "}
          <code className="bg-gray-200 px-1 rounded">componentDidUpdate</code>,
          and{" "}
          <code className="bg-gray-200 px-1 rounded">componentWillUnmount</code>.
        </p>
      </section>

      {/* SIDE EFFECTS */}
      <section className="bg-white p-6 rounded-xl shadow mb-10">
        <h2 className="text-2xl font-semibold mb-3">2️⃣ What are Side Effects?</h2>

        <ul className="list-disc ml-6 space-y-2 text-lg">
          <li>Fetching data from an API 🛰️</li>
          <li>Updating the DOM manually</li>
          <li>Setting up subscriptions or timers</li>
          <li>Listening for events</li>
          <li>Logging or analytics</li>
        </ul>
      </section>

      {/* BASIC SYNTAX */}
      <section className="bg-white p-6 rounded-xl shadow mb-10">
        <h2 className="text-2xl font-semibold mb-3">3️⃣ Basic Syntax</h2>

        <pre className="bg-slate-800 text-slate-200 p-4 rounded-lg overflow-x-auto mb-3">
{`useEffect(() => {
  // Your side effect logic here
});`}
        </pre>

        <p className="text-lg">This runs the function <b>after every render</b> by default.</p>
      </section>

      {/* EXAMPLE 1 */}
      <section className="bg-white p-6 rounded-xl shadow mb-10">
        <h2 className="text-2xl font-semibold mb-3">4️⃣ Example 1 – Runs After Every Render</h2>

        <pre className="bg-slate-800 text-slate-200 p-4 rounded-lg overflow-x-auto">
{`import React, { useState, useEffect } from 'react';

function Counter() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log('Component rendered or updated');
  });

  return (
    <div>
      <h2>Count: {count}</h2>
      <button onClick={() => setCount(count + 1)}>Increment</button>
    </div>
  );
}

export default Counter;`}
        </pre>

        <p className="text-lg mt-2">
          🧠 <b>Note:</b> Runs on every render or update (when{" "}
          <code className="bg-gray-200 px-1 rounded">count</code> changes).
        </p>
      </section>

      {/* EXAMPLE 2 */}
      <section className="bg-white p-6 rounded-xl shadow mb-10">
        <h2 className="text-2xl font-semibold mb-3">5️⃣ Example 2 – Run Only Once (on Mount)</h2>

        <div className="bg-[#dbeafe] p-4 rounded border-l-4 border-[#3b82f6] mb-4">
          To run a side effect only once, pass an empty array <code>[]</code>.
        </div>

        <pre className="bg-slate-800 text-slate-200 p-4 rounded-lg overflow-x-auto mb-3">
{`useEffect(() => {
  console.log('Component mounted');
}, []);`}
        </pre>

        <p className="text-lg">✅ Similar to <code className="bg-gray-200 px-1 rounded">componentDidMount</code>.</p>
      </section>

      {/* EXAMPLE 3 */}
      <section className="bg-white p-6 rounded-xl shadow mb-10">
        <h2 className="text-2xl font-semibold mb-3">6️⃣ Example 3 – Run When Specific Value Changes</h2>

        <pre className="bg-slate-800 text-slate-200 p-4 rounded-lg overflow-x-auto">
{`useEffect(() => {
  console.log('Count changed:', count);
}, [count]);`}
        </pre>

        <p className="text-lg mt-2">
          🔁 Runs only when <code className="bg-gray-200 px-1 rounded">count</code> changes.
        </p>
      </section>

      {/* CLEANUP FUNCTION */}
      <section className="bg-white p-6 rounded-xl shadow mb-10">
        <h2 className="text-2xl font-semibold mb-3">7️⃣ Example 4 – Cleanup Function</h2>

        <div className="bg-[#dbeafe] p-4 rounded border-l-4 border-[#3b82f6] mb-4">
          Return a cleanup function to remove listeners, timers, etc.
        </div>

        <pre className="bg-slate-800 text-slate-200 p-4 rounded-lg overflow-x-auto">
{`useEffect(() => {
  const timer = setInterval(() => {
    console.log('Timer running...');
  }, 1000);

  return () => clearInterval(timer);
}, []);`}
        </pre>

        <p className="mt-2 text-lg">
          🧹 Works like{" "}
          <code className="bg-gray-200 px-1 rounded">componentWillUnmount()</code>.
        </p>
      </section>

      {/* DEPENDENCY SUMMARY */}
      <section className="bg-white p-6 rounded-xl shadow mb-10">
        <h2 className="text-2xl font-semibold mb-3">8️⃣ useEffect Dependency Behavior Summary</h2>

        <table className="w-full border border-gray-300 mt-4">
          <thead>
            <tr className="bg-[#eff6ff]">
              <th className="p-2 border">Dependency Array</th>
              <th className="p-2 border">When it Runs</th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td className="p-2 border">❌ None</td>
              <td className="p-2 border">After every render</td>
            </tr>
            <tr>
              <td className="p-2 border">[] (Empty)</td>
              <td className="p-2 border">Only once (on mount)</td>
            </tr>
            <tr>
              <td className="p-2 border">[value]</td>
              <td className="p-2 border">When that value changes</td>
            </tr>
          </tbody>
        </table>
      </section>

      {/* COMMON MISTAKES */}
      <section className="bg-white p-6 rounded-xl shadow mb-10">
        <h2 className="text-2xl font-semibold mb-3">9️⃣ Common Mistakes to Avoid</h2>

        <ul className="list-disc ml-6 space-y-2 text-lg">
          <li>⚠️ Missing dependencies → stale data.</li>
          <li>⚠️ Adding unnecessary dependencies → infinite loops.</li>
          <li>❌ Not cleaning up timers or subscriptions.</li>
        </ul>
      </section>

      {/* REAL WORLD EXAMPLE */}
      <section className="bg-white p-6 rounded-xl shadow mb-10">
        <h2 className="text-2xl font-semibold mb-3">🔟 Real-World Example: Fetch API Data</h2>

        <pre className="bg-slate-800 text-slate-200 p-4 rounded-lg overflow-x-auto mb-3">
{`import React, { useEffect, useState } from 'react';

function UserList() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then(response => response.json())
      .then(data => setUsers(data));
  }, []);

  return (
    <ul>
      {users.map(user => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  );
}

export default UserList;`}
        </pre>

        <p className="text-lg">📦 Fetches data only once on mount.</p>
      </section>

      {/* FOOTER */}
      <footer className="text-center text-sm text-gray-500 mt-10">
        🧠 React useEffect Hook Notes | Created by <b>Bhupendra Singh</b>
      </footer>
    </div>
  );
};

export default UseEffect;
