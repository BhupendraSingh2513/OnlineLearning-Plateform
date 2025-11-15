import React from "react";

export default function ContextApi() {
  return (
    <div className="px-4 sm:px-10 py-6 bg-gray-50 text-gray-900">

      {/* Title */}
      <h1 className="text-3xl font-bold text-center text-blue-700 border-b-4 border-blue-500 pb-3">
        ⚛️ React Context API (Notes)
      </h1>

      {/* Section 1 */}
      <section className="bg-white p-6 rounded-xl shadow-md mt-6">
        <h2 className="text-2xl font-semibold text-blue-600">1️⃣ Introduction</h2>

        <div className="bg-blue-100 border-l-4 border-blue-500 p-4 rounded-md my-4">
          The <b>React Context API</b> helps share data <b>across multiple components</b>{" "}
          without manually passing props at every level — solving <b>props drilling</b>.
        </div>

        <h3 className="text-xl font-semibold text-blue-500 mt-3">💡 Real-Life Example:</h3>
        <p className="mt-2">
          Imagine user login data (name, theme). Instead of sending it again and again through
          child components, Context makes it accessible everywhere.
        </p>
      </section>

      {/* Section 2 */}
      <section className="bg-white p-6 rounded-xl shadow-md mt-6">
        <h2 className="text-2xl font-semibold text-blue-600">2️⃣ Why Context API?</h2>

        <ul className="list-disc ml-6 mt-2 space-y-1">
          <li>Avoids props drilling</li>
          <li>Manages global states (theme, auth, language)</li>
          <li>Makes code cleaner</li>
          <li>Lightweight alternative to Redux</li>
        </ul>
      </section>

      {/* Section 3 */}
      <section className="bg-white p-6 rounded-xl shadow-md mt-6">
        <h2 className="text-2xl font-semibold text-blue-600">3️⃣ Key Components of Context API</h2>

        <table className="w-full mt-4 border border-gray-300">
          <thead>
            <tr className="bg-blue-50">
              <th className="border p-2">Concept</th>
              <th className="border p-2">Description</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border p-2"><code>createContext()</code></td>
              <td className="border p-2">Creates a Context object to share data.</td>
            </tr>
            <tr>
              <td className="border p-2"><code>Provider</code></td>
              <td className="border p-2">Provides (supplies) data to child components.</td>
            </tr>
            <tr>
              <td className="border p-2"><code>useContext()</code></td>
              <td className="border p-2">Access the shared context data in components.</td>
            </tr>
          </tbody>
        </table>
      </section>

      {/* Section 4 */}
      <section className="bg-white p-6 rounded-xl shadow-md mt-6">
        <h2 className="text-2xl font-semibold text-blue-600">4️⃣ Step-by-Step Example</h2>

        <h3 className="text-xl font-semibold text-blue-500 mt-4">🔹 Step 1: Create a Context</h3>
        <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto mt-2">
{`import React, { createContext } from "react";

// Create context
export const UserContext = createContext();`}
        </pre>

        <h3 className="text-xl font-semibold text-blue-500 mt-4">🔹 Step 2: Provide Context</h3>
        <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto">
{`import React from "react";
import { UserContext } from "./UserContext";
import Child from "./Child";

function Parent() {
  const user = { name: "Bhupendra", role: "Developer" };

  return (
    <UserContext.Provider value={user}>
      <h1>Parent Component</h1>
      <Child />
    </UserContext.Provider>
  );
}

export default Parent;`}
        </pre>

        <h3 className="text-xl font-semibold text-blue-500 mt-4">🔹 Step 3: Consume Context</h3>
        <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto">
{`import React, { useContext } from "react";
import { UserContext } from "./UserContext";

function Child() {
  const user = useContext(UserContext);

  return (
    <div>
      <h2>Child Component</h2>
      <p>Name: {user.name}</p>
      <p>Role: {user.role}</p>
    </div>
  );
}

export default Child;`}
        </pre>

        <div className="bg-blue-100 border-l-4 border-blue-500 p-4 rounded-md mt-4">
          ✅ <b>Result:</b> Child gets the <b>user data</b> directly — no props drilling.
        </div>
      </section>

      {/* Section 5 */}
      <section className="bg-white p-6 rounded-xl shadow-md mt-6">
        <h2 className="text-2xl font-semibold text-blue-600">5️⃣ Folder Structure</h2>

        <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto">
{`src/
├── UserContext.jsx
├── Parent.jsx
├── Child.jsx
└── App.jsx`}
        </pre>
      </section>

      {/* Section 6 */}
      <section className="bg-white p-6 rounded-xl shadow-md mt-6">
        <h2 className="text-2xl font-semibold text-blue-600">6️⃣ Updating Context Value</h2>

        <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto">
{`import React, { createContext, useState } from "react";

export const ThemeContext = createContext();

function ThemeProvider({ children }) {
  const [theme, setTheme] = useState("light");

  const toggleTheme = () => {
    setTheme(prev => prev === "light" ? "dark" : "light");
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export default ThemeProvider;`}
        </pre>

        <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto mt-2">
{`import React, { useContext } from "react";
import { ThemeContext } from "./ThemeProvider";

function ThemeButton() {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <button onClick={toggleTheme}>
      Current Theme: {theme}
    </button>
  );
}

export default ThemeButton;`}
        </pre>

        <div className="bg-blue-100 border-l-4 border-blue-500 p-4 rounded-md mt-4">
          ✅ You can update shared state like theme globally.
        </div>
      </section>

      {/* Section 7 */}
      <section className="bg-white p-6 rounded-xl shadow-md mt-6">
        <h2 className="text-2xl font-semibold text-blue-600">7️⃣ Real-World Use Cases</h2>

        <ul className="list-disc ml-6 space-y-1 mt-2">
          <li>🌗 Theme toggle (Light/Dark)</li>
          <li>🔐 Authentication</li>
          <li>🌍 Multi-language support</li>
          <li>🛒 Shopping cart (global data)</li>
        </ul>
      </section>

      {/* Section 8 */}
      <section className="bg-white p-6 rounded-xl shadow-md mt-6">
        <h2 className="text-2xl font-semibold text-blue-600">8️⃣ Best Practices</h2>

        <ul className="list-disc ml-6 space-y-1 mt-2">
          <li>Use Context for <b>global data</b> (user, theme, auth).</li>
          <li>Do NOT overuse — props are simpler for small data.</li>
          <li>Organize contexts inside a <code>context/</code> folder.</li>
          <li>Make reusable provider components.</li>
        </ul>
      </section>

      {/* Section 9 */}
      <section className="bg-white p-6 rounded-xl shadow-md mt-6">
        <h2 className="text-2xl font-semibold text-blue-600">9️⃣ Summary</h2>

        <ul className="list-disc ml-6 mt-2 space-y-1">
          <li>Context API = Global state sharing</li>
          <li>Avoids tedious props drilling</li>
          <li>Uses <code>createContext</code>, <code>Provider</code>, <code>useContext</code></li>
        </ul>

        <div className="bg-blue-100 border-l-4 border-blue-500 p-4 rounded-md mt-4">
          ✅ <b>Formula:</b>  
          <code>createContext + Provider + useContext = Global State Sharing</code>
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center mt-10 text-gray-600 text-sm">
        🧠 Created by <b>Bhupendra Singh</b> | React Context API Notes
      </footer>
    </div>
  );
}
