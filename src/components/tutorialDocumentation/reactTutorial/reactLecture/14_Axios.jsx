import React from "react";

export default function Axios() {
  return (
    <div className="bg-gray-100 min-h-screen p-5 md:p-10 text-gray-800">

      {/* Title */}
      <h1 className="text-3xl md:text-4xl font-bold text-blue-600 text-center border-b-4 border-blue-400 pb-3">
        ⚙️ Axios in React
      </h1>

      {/* Section 1 */}
      <section className="bg-white p-6 mt-6 rounded-xl shadow">
        <h2 className="text-2xl font-semibold text-blue-600">1️⃣ Introduction to Axios</h2>

        <div className="bg-blue-100 border-l-4 border-blue-500 p-4 my-3 rounded">
          <b>Axios</b> is a <b>promise-based HTTP client</b> for making requests from browsers or Node.js.
          It simplifies working with APIs — easier syntax, automatic JSON handling, and better error control.
        </div>

        <h3 className="font-semibold mt-4">✨ Why use Axios instead of Fetch?</h3>
        <ul className="list-disc ml-6 mt-2 space-y-1">
          <li>Automatic JSON data transformation</li>
          <li>Better error handling</li>
          <li>Supports timeout & interceptors</li>
          <li>Cleaner syntax for GET/POST/PUT/DELETE</li>
        </ul>
      </section>

      {/* Section 2 */}
      <section className="bg-white p-6 mt-6 rounded-xl shadow">
        <h2 className="text-2xl font-semibold text-blue-600">2️⃣ Installation and Import</h2>

        <pre className="bg-slate-900 text-gray-200 p-4 rounded-lg overflow-x-auto mt-2">
{`npm install axios`}
        </pre>

        <h3 className="font-semibold mt-4">Import in React Component</h3>

        <pre className="bg-slate-900 text-gray-200 p-4 rounded-lg overflow-x-auto mt-2">
{`import axios from "axios";`}
        </pre>
      </section>

      {/* Section 3 */}
      <section className="bg-white p-6 mt-6 rounded-xl shadow">
        <h2 className="text-2xl font-semibold text-blue-600">3️⃣ GET Request Example</h2>

        <pre className="bg-slate-900 text-gray-200 p-4 rounded-lg overflow-x-auto mt-2">
{`import React, { useEffect, useState } from "react";
import axios from "axios";

function UsersList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((response) => {
        setUsers(response.data);
        setLoading(false);
      })
      .catch(() => {
        setError("Error fetching users");
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div>
      <h2>User List</h2>
      <ul>
        {users.map((u) => (
          <li key={u.id}>{u.name}</li>
        ))}
      </ul>
    </div>
  );
}

export default UsersList;`}
        </pre>

        <div className="bg-blue-100 border-l-4 border-blue-500 p-4 my-3 rounded">
          ✅ <b>Note:</b> Axios automatically converts the response to JSON.
        </div>
      </section>

      {/* Section 4 */}
      <section className="bg-white p-6 mt-6 rounded-xl shadow">
        <h2 className="text-2xl font-semibold text-blue-600">4️⃣ POST Request Example</h2>

        <pre className="bg-slate-900 text-gray-200 p-4 rounded-lg overflow-x-auto mt-2">
{`import React from "react";
import axios from "axios";

function CreateUser() {
  const handleCreateUser = async () => {
    try {
      const response = await axios.post(
        "https://jsonplaceholder.typicode.com/users",
        { name: "Bhupendra", email: "bhupendra@example.com" }
      );
      console.log("Created User:", response.data);
    } catch (error) {
      console.error("Error:", error);
    }
  };

  return <button onClick={handleCreateUser}>Create User</button>;
}

export default CreateUser;`}
        </pre>
      </section>

      {/* Section 5 */}
      <section className="bg-white p-6 mt-6 rounded-xl shadow">
        <h2 className="text-2xl font-semibold text-blue-600">5️⃣ Axios Methods Explained</h2>

        <table className="w-full border-collapse mt-3">
          <thead>
            <tr className="bg-blue-100">
              <th className="border p-2">Method</th>
              <th className="border p-2">Purpose</th>
              <th className="border p-2">Example</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border p-2"><code>axios.get(url)</code></td>
              <td className="border p-2">Fetch data</td>
              <td className="border p-2"><code>axios.get("/users")</code></td>
            </tr>

            <tr>
              <td className="border p-2"><code>axios.post(url, data)</code></td>
              <td className="border p-2">Send data</td>
              <td className="border p-2"><code>axios.post("/users")</code></td>
            </tr>

            <tr>
              <td className="border p-2"><code>axios.put(url, data)</code></td>
              <td className="border p-2">Update resource</td>
              <td className="border p-2"><code>axios.put("/users/1")</code></td>
            </tr>

            <tr>
              <td className="border p-2"><code>axios.delete(url)</code></td>
              <td className="border p-2">Delete resource</td>
              <td className="border p-2"><code>axios.delete("/users/1")</code></td>
            </tr>
          </tbody>
        </table>
      </section>

      {/* Section 6 */}
      <section className="bg-white p-6 mt-6 rounded-xl shadow">
        <h2 className="text-2xl font-semibold text-blue-600">6️⃣ Axios vs Fetch</h2>

        <table className="w-full border-collapse mt-3">
          <thead>
            <tr className="bg-blue-100">
              <th className="border p-2">Feature</th>
              <th className="border p-2">Axios</th>
              <th className="border p-2">Fetch</th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td className="border p-2">📦 JSON Handling</td>
              <td className="border p-2">Auto-converts JSON</td>
              <td className="border p-2">Manual <code>res.json()</code></td>
            </tr>
            <tr>
              <td className="border p-2">⚙️ Error Handling</td>
              <td className="border p-2">Rejects on errors</td>
              <td className="border p-2">No auto reject</td>
            </tr>
            <tr>
              <td className="border p-2">🕒 Timeout</td>
              <td className="border p-2">Built-in</td>
              <td className="border p-2">Not built-in</td>
            </tr>
            <tr>
              <td className="border p-2">🔁 Interceptors</td>
              <td className="border p-2">Supported</td>
              <td className="border p-2">Not available</td>
            </tr>
          </tbody>
        </table>
      </section>

      {/* Section 7 */}
      <section className="bg-white p-6 mt-6 rounded-xl shadow">
        <h2 className="text-2xl font-semibold text-blue-600">7️⃣ Bonus: Axios Interceptors</h2>

        <pre className="bg-slate-900 text-gray-200 p-4 rounded-lg overflow-x-auto mt-2">
{`import axios from "axios";

axios.interceptors.request.use(
  (config) => {
    console.log("Request:", config.url);
    return config;
  },
  (error) => Promise.reject(error)
);

axios.interceptors.response.use(
  (response) => {
    console.log("Status:", response.status);
    return response;
  },
  (error) => Promise.reject(error)
);`}
        </pre>
      </section>

      {/* Section 8 */}
      <section className="bg-white p-6 mt-6 rounded-xl shadow mb-10">
        <h2 className="text-2xl font-semibold text-blue-600">8️⃣ Summary</h2>

        <ul className="list-disc ml-6 mt-3 space-y-1">
          <li><b>Axios</b> is a powerful HTTP client for React.</li>
          <li>Cleaner syntax for API calls.</li>
          <li>Automatic JSON handling.</li>
          <li>Interceptors for global control.</li>
        </ul>

        <div className="bg-blue-100 border-l-4 border-blue-500 p-4 mt-4 rounded">
          ✅ <b>Formula:</b>  
          <code>Axios + useEffect + useState = Easy & Reliable API Requests</code>
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center text-gray-600 text-sm mt-6">
        🧠 Created by <b>Bhupendra Singh</b> | Axios in React Notes
      </footer>
    </div>
  );
}
