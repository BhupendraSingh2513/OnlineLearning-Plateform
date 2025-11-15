import React from "react";

export default function ConditionalRendering() {
  return (
    <div className="p-6 bg-gray-100 text-gray-800">
      <h1 className="text-3xl text-blue-600 font-bold text-center border-b-2 border-blue-400 pb-2">
        ⚛️ Conditional Rendering in React (HTML Notes)
      </h1>

      {/* Section 1 */}
      <section className="bg-white p-6 mt-6 rounded-xl shadow">
        <h2 className="text-2xl text-blue-600 font-semibold">1️⃣ Introduction</h2>

        <div className="bg-blue-100 p-4 border-l-4 border-blue-500 rounded-md mt-2">
          <strong>Conditional Rendering</strong> in React means displaying UI
          elements or components based on certain conditions — just like using{" "}
          <code>if</code> statements in JavaScript.
        </div>

        <h3 className="mt-4 font-semibold">💡 Example Concept:</h3>
        <pre className="bg-slate-900 text-gray-200 p-3 rounded-md overflow-x-auto">
{`if (isLoggedIn) {
  show Dashboard
} else {
  show Login Page
}`}
        </pre>
      </section>

      {/* Section 2 */}
      <section className="bg-white p-6 mt-6 rounded-xl shadow">
        <h2 className="text-2xl text-blue-600 font-semibold">
          2️⃣ Why Conditional Rendering?
        </h2>

        <ul className="list-disc ml-6 mt-2">
          <li>To display dynamic UI elements.</li>
          <li>To hide/show components based on state.</li>
          <li>To handle loading, error & success UI states.</li>
        </ul>
      </section>

      {/* Section 3 */}
      <section className="bg-white p-6 mt-6 rounded-xl shadow">
        <h2 className="text-2xl text-blue-600 font-semibold">
          3️⃣ Techniques for Conditional Rendering
        </h2>

        <table className="w-full border border-gray-300 mt-4">
          <thead>
            <tr className="bg-blue-50">
              <th className="border p-2">Technique</th>
              <th className="border p-2">Description</th>
              <th className="border p-2">Example</th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td className="border p-2 font-semibold">if / else</td>
              <td className="border p-2">Use JS condition before returning JSX.</td>
              <td className="border p-2">
                <pre className="bg-slate-900 text-gray-200 p-2 rounded-md overflow-x-auto">
{`if (isLoggedIn) {
  return <Dashboard />;
} else {
  return <Login />;
}`}
                </pre>
              </td>
            </tr>

            <tr>
              <td className="border p-2 font-semibold">Ternary Operator</td>
              <td className="border p-2">Inline condition inside JSX.</td>
              <td className="border p-2">
                <pre className="bg-slate-900 text-gray-200 p-2 rounded-md overflow-x-auto">
{`{isLoggedIn ? <Dashboard /> : <Login />}`}
                </pre>
              </td>
            </tr>

            <tr>
              <td className="border p-2 font-semibold">Logical AND (&&)</td>
              <td className="border p-2">Render only if condition is true.</td>
              <td className="border p-2">
                <pre className="bg-slate-900 text-gray-200 p-2 rounded-md overflow-x-auto">
{`{isAdmin && <AdminPanel />}`}
                </pre>
              </td>
            </tr>

            <tr>
              <td className="border p-2 font-semibold">Early Return</td>
              <td className="border p-2">Return early if condition fails.</td>
              <td className="border p-2">
                <pre className="bg-slate-900 text-gray-200 p-2 rounded-md overflow-x-auto">
{`if (!user) return <Login />;`}
                </pre>
              </td>
            </tr>
          </tbody>
        </table>
      </section>

      {/* Section 4 */}
      <section className="bg-white p-6 mt-6 rounded-xl shadow">
        <h2 className="text-2xl text-blue-600 font-semibold">
          4️⃣ Example: Login & Logout
        </h2>

        <pre className="bg-slate-900 text-gray-200 p-3 rounded-md overflow-x-auto mt-4">
{`import React, { useState } from "react";

function LoginControl() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <div>
      <h2>Welcome to Conditional Rendering Demo</h2>

      {isLoggedIn ? (
        <div>
          <p>Hello, Bhupendra!</p>
          <button onClick={() => setIsLoggedIn(false)}>Logout</button>
        </div>
      ) : (
        <div>
          <p>Please login to continue.</p>
          <button onClick={() => setIsLoggedIn(true)}>Login</button>
        </div>
      )}
    </div>
  );
}

export default LoginControl;`}
        </pre>
      </section>

      {/* Section 5 */}
      <section className="bg-white p-6 mt-6 rounded-xl shadow">
        <h2 className="text-2xl text-blue-600 font-semibold">
          5️⃣ Example: Loading, Error & Data Rendering
        </h2>

        <div className="bg-blue-100 p-4 border-l-4 border-blue-500 rounded-md">
          Conditional rendering is used with APIs to show loading, error, or data
          states dynamically.
        </div>

        <pre className="bg-slate-900 text-gray-200 p-3 rounded-md overflow-x-auto mt-4">
{`if (loading) return <p>Loading...</p>;
if (error) return <p style={{ color: "red" }}>{error}</p>;`}
        </pre>
      </section>

      {/* Section 6 */}
      <section className="bg-white p-6 mt-6 rounded-xl shadow">
        <h2 className="text-2xl text-blue-600 font-semibold">6️⃣ Real-World Use Cases</h2>

        <ul className="list-disc ml-6 mt-2">
          <li>Show login/logout view</li>
          <li>Display "No Data Found"</li>
          <li>Toggle Dark/Light Mode</li>
          <li>Display modals conditionally</li>
          <li>Handle dashboard UI states</li>
        </ul>
      </section>

      {/* Section 7 */}
      <section className="bg-white p-6 mt-6 rounded-xl shadow">
        <h2 className="text-2xl text-blue-600 font-semibold">7️⃣ Summary</h2>

        <ul className="list-disc ml-6 mt-2">
          <li>Conditional Rendering makes UI dynamic & interactive.</li>
          <li>Use If/Else, Ternary, && depending on situation.</li>
          <li>Frequently used in API-based UIs.</li>
        </ul>

        <div className="bg-blue-100 p-4 border-l-4 border-blue-500 rounded-md mt-3">
          <code>State + Condition + JSX = Dynamic React UI</code>
        </div>
      </section>

      <footer className="text-center text-sm text-gray-500 mt-6">
        🧠 Created by <b>Bhupendra Singh</b>
      </footer>
    </div>
  );
}
