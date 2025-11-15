import React from "react";

const ReactIntroduction = () => {
  return (
    <div className="min-h-screen w-full bg-[#f5f7fa] text-[#222] py-10 px-6 leading-relaxed">

      {/* Section 1 */}
      <section className="bg-white p-8 sm:p-10 my-8 rounded-xl shadow-lg">
        <h1 className="text-3xl sm:text-4xl font-bold text-center text-[#1d4ed8] border-b-2 border-blue-400 pb-2 mb-6">
          1️⃣ Introduction to React
        </h1>

        <div className="bg-blue-100 p-4 border-l-4 border-blue-500 rounded mb-6">
          <strong>React</strong> is a <b>JavaScript library</b> developed by{" "}
          <b>Facebook (Meta) in 2011</b> for building fast, interactive, and reusable
          user interfaces — mainly for Single Page Applications (SPAs).
        </div>

        <h2 className="text-2xl font-semibold text-blue-700 mb-3">Working of React</h2>

        <div className="bg-blue-100 p-4 border-l-4 border-blue-500 rounded mb-6">
          <strong>React</strong> creates a webpage with small and reusable{" "}
          <b>components</b> which provide <b>Reusable UI parts, Easy management,
          Debugging, and Scalability</b>.
        </div>

        <h3 className="text-xl font-semibold text-blue-700 mb-3">✨ Key Features</h3>

        <table className="w-full border-collapse my-4">
          <thead>
            <tr className="bg-blue-50">
              <th className="border border-gray-300 p-2 text-left">Feature</th>
              <th className="border border-gray-300 p-2 text-left">Description</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border border-gray-300 p-2">🧱 Component-Based</td>
              <td className="border border-gray-300 p-2">
                Build UI using small, reusable building blocks.
              </td>
            </tr>
            <tr>
              <td className="border border-gray-300 p-2">⚡ Virtual DOM</td>
              <td className="border border-gray-300 p-2">
                Updates only the changed parts for high performance.
              </td>
            </tr>
            <tr>
              <td className="border border-gray-300 p-2">🔁 One-Way Data Flow</td>
              <td className="border border-gray-300 p-2">
                Easier debugging with unidirectional flow.
              </td>
            </tr>
            <tr>
              <td className="border border-gray-300 p-2">🧩 Declarative</td>
              <td className="border border-gray-300 p-2">
                Focus on <i>what</i> UI should look like; React handles the rest.
              </td>
            </tr>
            <tr>
              <td className="border border-gray-300 p-2">🌐 SPA</td>
              <td className="border border-gray-300 p-2">
                Loads a single page and updates dynamically.
              </td>
            </tr>
          </tbody>
        </table>

        <h3 className="text-xl font-semibold text-blue-700 mt-6 mb-3">🧠 Example:</h3>

        <pre className="bg-slate-800 text-slate-200 p-4 rounded-lg overflow-x-auto">
          <code>{`function Welcome() {
  return <h1>Hello, React!</h1>;
}

export default Welcome;`}</code>
        </pre>
      </section>

      {/* Section 2 */}
      <section className="bg-white p-8 sm:p-10 my-8 rounded-xl shadow-lg">
        <h2 className="text-2xl font-semibold text-blue-700 mb-3">
          2️⃣ Setting up React with Vite
        </h2>

        <div className="bg-blue-100 p-4 border-l-4 border-blue-500 rounded mb-6">
          <b>Vite</b> is a next-generation frontend build tool — faster than CRA.
        </div>

        <h3 className="text-xl font-semibold text-blue-700 mb-3">🪜 Step-by-Step Setup</h3>

        <ol className="list-decimal ml-6 space-y-4 text-lg">
          <li>
            <strong>Create a React project:</strong>
            <pre className="bg-slate-800 text-slate-200 p-4 rounded-lg overflow-x-auto">
              <code>npm create vite@latest my-react-app</code>
            </pre>
          </li>

          <li>
            <strong>Choose options:</strong>
            <pre className="bg-slate-800 text-slate-200 p-4 rounded-lg overflow-x-auto">
              <code>{`✔ Select framework: React
✔ Select variant: JavaScript or TypeScript`}</code>
            </pre>
          </li>

          <li>
            <strong>Move to folder:</strong>
            <pre className="bg-slate-800 text-slate-200 p-4 rounded-lg overflow-x-auto">
              <code>cd my-react-app</code>
            </pre>
          </li>

          <li>
            <strong>Install dependencies:</strong>
            <pre className="bg-slate-800 text-slate-200 p-4 rounded-lg overflow-x-auto">
              <code>npm install</code>
            </pre>
          </li>

          <li>
            <strong>Run development server:</strong>
            <pre className="bg-slate-800 text-slate-200 p-4 rounded-lg overflow-x-auto">
              <code>npm run dev</code>
            </pre>
            Open: <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">http://localhost:5173</code>
          </li>
        </ol>
      </section>

      {/* Section 3 */}
      <section className="bg-white p-8 sm:p-10 my-8 rounded-xl shadow-lg">
        <h2 className="text-2xl font-semibold text-blue-700 mb-3">
          3️⃣ Default Folder Structure (Vite)
        </h2>

        <pre className="bg-slate-800 text-slate-200 p-4 rounded-lg overflow-x-auto">
          <code>{`my-react-app/
│
├── node_modules/
├── public/
│   └── vite.svg
│
├── src/
│   ├── assets/
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   ├── main.jsx
│   └── components/
│       └── Example.jsx
│
├── package.json
├── vite.config.js
└── index.html`}</code>
        </pre>
      </section>

      {/* Section 4 */}
      <section className="bg-white p-8 sm:p-10 my-8 rounded-xl shadow-lg">
        <h2 className="text-2xl font-semibold text-blue-700 mb-3">
          4️⃣ Main Files Explained
        </h2>

        <table className="w-full border-collapse my-4">
          <thead>
            <tr className="bg-blue-50">
              <th className="border border-gray-300 p-2">File</th>
              <th className="border border-gray-300 p-2">Purpose</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border border-gray-300 p-2">
                <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">
                  main.jsx
                </code>
              </td>
              <td className="border border-gray-300 p-2">
                Entry point – connects React to DOM.
              </td>
            </tr>

            <tr>
              <td className="border border-gray-300 p-2">
                <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">
                  App.jsx
                </code>
              </td>
              <td className="border border-gray-300 p-2">
                Root component – defines UI.
              </td>
            </tr>

            <tr>
              <td className="border border-gray-300 p-2">
                index.css / App.css
              </td>
              <td className="border border-gray-300 p-2">
                Component + global styles.
              </td>
            </tr>

            <tr>
              <td className="border border-gray-300 p-2">vite.config.js</td>
              <td className="border border-gray-300 p-2">
                Vite configuration.
              </td>
            </tr>

            <tr>
              <td className="border border-gray-300 p-2">components/</td>
              <td className="border border-gray-300 p-2">
                Reusable UI elements.
              </td>
            </tr>
          </tbody>
        </table>

        <h3 className="text-xl font-semibold text-blue-700 my-3">🔹 main.jsx</h3>
        <pre className="bg-slate-800 text-slate-200 p-4 rounded-lg overflow-x-auto">
          <code>{`import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)`}</code>
        </pre>

        <h3 className="text-xl font-semibold text-blue-700 my-3">🔹 App.jsx</h3>

        <pre className="bg-slate-800 text-slate-200 p-4 rounded-lg overflow-x-auto">
          <code>{`function App() {
  return (
    <div>
      <h1>Welcome to React with Vite 🚀</h1>
    </div>
  )
}

export default App`}</code>
        </pre>
      </section>

      {/* Section 5 */}
      <section className="bg-white p-8 sm:p-10 my-8 rounded-xl shadow-lg">
        <h2 className="text-2xl font-semibold text-blue-700 mb-3">
          5️⃣ Recommended Folder Structure
        </h2>

        <pre className="bg-slate-800 text-slate-200 p-4 rounded-lg overflow-x-auto">
          <code>{`src/
├── assets/
├── components/
├── pages/
├── context/
├── hooks/
├── services/
├── styles/
├── App.jsx
└── main.jsx`}</code>
        </pre>
      </section>

      {/* Section 6 */}
      <section className="bg-white p-8 sm:p-10 my-8 rounded-xl shadow-lg">
        <h2 className="text-2xl font-semibold text-blue-700 mb-3">
          6️⃣ Difference Between <code>.js</code> and <code>.jsx</code>
        </h2>

        <div className="bg-blue-100 p-4 border-l-4 border-blue-500 rounded mb-6">
          In React projects, both <b>.js</b> and <b>.jsx</b> files are used.
        </div>

        <table className="w-full border-collapse my-4">
          <thead>
            <tr className="bg-blue-50">
              <th className="border border-gray-300 p-2">Aspect</th>
              <th className="border border-gray-300 p-2">
                <code>.js</code>
              </th>
              <th className="border border-gray-300 p-2">
                <code>.jsx</code>
              </th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td className="border border-gray-300 p-2">🔹 Purpose</td>
              <td className="border border-gray-300 p-2">Standard JS</td>
              <td className="border border-gray-300 p-2">JS + JSX</td>
            </tr>
            <tr>
              <td className="border border-gray-300 p-2">🔹 Syntax</td>
              <td className="border border-gray-300 p-2">
                Only JavaScript logic
              </td>
              <td className="border border-gray-300 p-2">
                Contains JSX markup
              </td>
            </tr>
            <tr>
              <td className="border border-gray-300 p-2">🔹 Compilation</td>
              <td className="border border-gray-300 p-2">No extra step</td>
              <td className="border border-gray-300 p-2">Uses Babel</td>
            </tr>
            <tr>
              <td className="border border-gray-300 p-2">🔹 Readability</td>
              <td className="border border-gray-300 p-2">Less readable</td>
              <td className="border border-gray-300 p-2">Very readable</td>
            </tr>
            <tr>
              <td className="border border-gray-300 p-2">🔹 Example</td>
              <td className="border border-gray-300 p-2">
                <pre className="bg-slate-800 text-slate-200 p-2 rounded">
                  <code>{`function Greet() {
  return React.createElement('h1', null, 'Hello JS');
}`}</code>
                </pre>
              </td>
              <td className="border border-gray-300 p-2">
                <pre className="bg-slate-800 text-slate-200 p-2 rounded">
                  <code>{`function Greet() {
  return <h1>Hello JSX</h1>;
}`}</code>
                </pre>
              </td>
            </tr>
          </tbody>
        </table>

        <div className="bg-blue-100 p-4 border-l-4 border-blue-500 rounded mt-4">
          💡 Tip: Use <b>.jsx</b> when the file contains JSX.
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center text-gray-600 text-sm mt-12">
        <p>
          🧠 Created by <b>Bhupendra Singh</b> | React Notes with Vite Setup
        </p>
      </footer>
    </div>
  );
};

export default ReactIntroduction;
