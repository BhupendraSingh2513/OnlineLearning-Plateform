import React from "react";

export default function FetchApi() {
  return (
    <div className="bg-gray-100 min-h-screen p-5 md:p-10 text-gray-800">

      {/* Title */}
      <h1 className="text-3xl md:text-4xl font-bold text-blue-600 text-center border-b-4 border-blue-400 pb-3">
        🚀 Fetch API in React
      </h1>

      {/* Section 1 */}
      <section className="bg-white p-6 mt-6 rounded-xl shadow">
        <h2 className="text-2xl font-semibold text-blue-600">1️⃣ What is Fetch API?</h2>

        <div className="bg-blue-100 border-l-4 border-blue-500 p-4 my-3 rounded">
          The <strong>Fetch API</strong> in React is used to <b>get or send data</b> 
          from web servers or APIs. It helps React components interact with external resources 
          like JSON data or REST APIs.
        </div>

        <h3 className="font-semibold mt-4">🔹 Basic JavaScript Example</h3>

        <pre className="bg-slate-900 text-gray-200 p-4 rounded-lg overflow-x-auto mt-2">
{`fetch('https://api.example.com/data')
  .then(response => response.json())
  .then(data => console.log(data))
  .catch(error => console.error('Error:', error));`}
        </pre>

        <div className="bg-blue-100 border-l-4 border-blue-500 p-4 my-3 rounded">
          ✅ <b>Note:</b> The <code>fetch()</code> method returns a <b>Promise</b> that 
          resolves to a <b>Response</b> object.
        </div>
      </section>

      {/* Section 2 */}
      <section className="bg-white p-6 mt-6 rounded-xl shadow">
        <h2 className="text-2xl font-semibold text-blue-600">2️⃣ Using Fetch in React</h2>

        <div className="bg-blue-100 border-l-4 border-blue-500 p-4 my-3 rounded">
          In React, we use <code>fetch()</code> inside <b>useEffect()</b> so data loads automatically 
          when the component first renders.
        </div>

        <pre className="bg-slate-900 text-gray-200 p-4 rounded-lg overflow-x-auto mt-2">
{`import React, { useEffect, useState } from "react";

function UsersList() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => setUsers(data))
      .catch((err) => console.error("Error:", err));
  }, []);

  return (
    <div>
      <h2>User List</h2>
      <ul>
        {users.map((user) => (
          <li key={user.id}>{user.name}</li>
        ))}
      </ul>
    </div>
  );
}

export default UsersList;`}
        </pre>
      </section>

      {/* Section 3 */}
      <section className="bg-white p-6 mt-6 rounded-xl shadow">
        <h2 className="text-2xl font-semibold text-blue-600">3️⃣ Explanation of Key Parts</h2>

        <table className="w-full border-collapse mt-3">
          <thead>
            <tr className="bg-blue-100">
              <th className="border p-2">Part</th>
              <th className="border p-2">Purpose</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border p-2"><code>useState([])</code></td>
              <td className="border p-2">Stores fetched data.</td>
            </tr>
            <tr>
              <td className="border p-2"><code>useEffect()</code></td>
              <td className="border p-2">Runs when component mounts.</td>
            </tr>
            <tr>
              <td className="border p-2"><code>fetch()</code></td>
              <td className="border p-2">Sends a request to the API.</td>
            </tr>
            <tr>
              <td className="border p-2"><code>.then()</code></td>
              <td className="border p-2">Processes the API response.</td>
            </tr>
            <tr>
              <td className="border p-2"><code>.catch()</code></td>
              <td className="border p-2">Handles any errors.</td>
            </tr>
          </tbody>
        </table>
      </section>

      {/* Section 4 */}
      <section className="bg-white p-6 mt-6 rounded-xl shadow">
        <h2 className="text-2xl font-semibold text-blue-600">4️⃣ Example: POST Request</h2>

        <pre className="bg-slate-900 text-gray-200 p-4 rounded-lg overflow-x-auto mt-2">
{`function CreateUser() {
  const createUser = () => {
    fetch("https://jsonplaceholder.typicode.com/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: "Bhupendra",
        email: "bhupendra@example.com"
      })
    })
      .then((res) => res.json())
      .then((data) => console.log("Created:", data))
      .catch((err) => console.error("Error:", err));
  };

  return <button onClick={createUser}>Create User</button>;
}

export default CreateUser;`}
        </pre>
      </section>

      {/* Section 5 */}
      <section className="bg-white p-6 mt-6 rounded-xl shadow">
        <h2 className="text-2xl font-semibold text-blue-600">5️⃣ Fetch API vs Axios</h2>

        <table className="w-full border-collapse mt-3">
          <thead>
            <tr className="bg-blue-100">
              <th className="border p-2">Feature</th>
              <th className="border p-2">Fetch API</th>
              <th className="border p-2">Axios</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border p-2">Built-in</td>
              <td className="border p-2">✔ No installation required</td>
              <td className="border p-2">❌ Requires installation</td>
            </tr>
            <tr>
              <td className="border p-2">JSON Parsing</td>
              <td className="border p-2">Manual <code>.json()</code></td>
              <td className="border p-2">Automatic</td>
            </tr>
            <tr>
              <td className="border p-2">Error Handling</td>
              <td className="border p-2">Does NOT reject 404/500</td>
              <td className="border p-2">Rejects automatically</td>
            </tr>
            <tr>
              <td className="border p-2">Ease of Use</td>
              <td className="border p-2">Good for simple APIs</td>
              <td className="border p-2">Best for complex APIs</td>
            </tr>
          </tbody>
        </table>

        <div className="bg-blue-100 border-l-4 border-blue-500 p-4 my-3 rounded">
          💡 <b>Tip:</b> Use <b>Fetch API</b> for small apps and <b>Axios</b> for advanced use cases.
        </div>
      </section>

      {/* Section 6 */}
      <section className="bg-white p-6 mt-6 rounded-xl shadow">
        <h2 className="text-2xl font-semibold text-blue-600">6️⃣ Summary</h2>

        <ul className="list-disc ml-6 mt-3">
          <li>Use <code>useEffect()</code> + <code>fetch()</code> to load data.</li>
          <li>Always handle loading and error states.</li>
          <li>POST requests require <code>method</code>, <code>headers</code>, and <code>body</code>.</li>
          <li>Axios is easier for bigger projects.</li>
        </ul>

        <div className="bg-blue-100 border-l-4 border-blue-500 p-4 mt-4 rounded">
          ✅ <b>In short:</b> Fetch API helps React apps communicate with backend servers easily.
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center text-gray-600 text-sm mt-10">
        🧠 Created by <b>Bhupendra Singh</b> | Fetch API in React Notes
      </footer>

    </div>
  );
}
