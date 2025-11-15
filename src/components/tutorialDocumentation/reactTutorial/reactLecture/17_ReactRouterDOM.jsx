import React from "react";

export default function ReactRouter() {
  return (
    <div className="p-6 md:p-10 bg-gray-100 text-gray-800 leading-relaxed">

      <h1 className="text-3xl md:text-4xl font-bold text-blue-700 text-center border-b-2 border-blue-400 pb-2">
        ⚛️ React Router DOM Setup (Notes)
      </h1>

      {/* Section 1 */}
      <section className="bg-white p-6 rounded-xl shadow mt-8">
        <h2 className="text-2xl font-semibold text-blue-600">1️⃣ Introduction</h2>

        <div className="bg-blue-100 border-l-4 border-blue-500 p-4 rounded mt-3">
          <b>React Router DOM</b> is a standard library for routing in React
          applications. It allows you to create <b>Single Page Applications (SPA)</b>
          without page reloads.
        </div>

        <ul className="list-disc ml-6 mt-3 space-y-1">
          <li>✅ Enables navigation between components.</li>
          <li>✅ Uses dynamic URL-based routing.</li>
          <li>✅ Prevents full page reloads, preserving state.</li>
        </ul>
      </section>

      {/* Section 2 */}
      <section className="bg-white p-6 rounded-xl shadow mt-8">
        <h2 className="text-2xl font-semibold text-blue-600">2️⃣ Installation</h2>

        <pre className="bg-slate-800 text-slate-200 p-4 rounded mt-3 overflow-x-auto">
{`npm install react-router-dom`}
        </pre>

        <div className="bg-blue-100 border-l-4 border-blue-500 p-4 rounded mt-3">
          Installs the latest React Router v6+. Required for SPA navigation.
        </div>
      </section>

      {/* Section 3 */}
      <section className="bg-white p-6 rounded-xl shadow mt-8">
        <h2 className="text-2xl font-semibold text-blue-600">3️⃣ Folder Structure</h2>

        <pre className="bg-slate-800 text-slate-200 p-4 rounded mt-3 overflow-x-auto">
{`src/
├── components/
│   ├── Navbar.jsx
│   ├── Home.jsx
│   ├── About.jsx
│   └── Contact.jsx
├── App.jsx
├── main.jsx
└── index.css`}
        </pre>
      </section>

      {/* Section 4 */}
      <section className="bg-white p-6 rounded-xl shadow mt-8">
        <h2 className="text-2xl font-semibold text-blue-600">4️⃣ Setting Up Router</h2>

        <pre className="bg-slate-800 text-slate-200 p-4 rounded mt-3 overflow-x-auto">
{`import { BrowserRouter, Routes, Route } from "react-router-dom";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </BrowserRouter>
  );
}`}
        </pre>

        <div className="bg-blue-100 border-l-4 border-blue-500 p-4 rounded mt-3">
          <ul className="list-disc ml-6">
            <li><code>BrowserRouter</code> → Wraps the full app.</li>
            <li><code>Routes</code> → Container for multiple routes.</li>
            <li><code>Route</code> → Maps path to component.</li>
          </ul>
        </div>
      </section>

      {/* Section 5 */}
      <section className="bg-white p-6 rounded-xl shadow mt-8">
        <h2 className="text-2xl font-semibold text-blue-600">5️⃣ Navigation with &lt;Link&gt;</h2>

        <pre className="bg-slate-800 text-slate-200 p-4 rounded mt-3 overflow-x-auto">
{`import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav>
      <ul>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/about">About</Link></li>
        <li><Link to="/contact">Contact</Link></li>
      </ul>
    </nav>
  );
}`}
        </pre>

        <div className="bg-blue-100 border-l-4 border-blue-500 p-4 rounded mt-3">
          🔹 <b>Link</b> replaces &lt;a&gt; tag to prevent page reload.
        </div>
      </section>

      {/* Section 6 */}
      <section className="bg-white p-6 rounded-xl shadow mt-8">
        <h2 className="text-2xl font-semibold text-blue-600">6️⃣ Nested Routes</h2>

        <pre className="bg-slate-800 text-slate-200 p-4 rounded mt-3 overflow-x-auto">
{`<Routes>
  <Route path="/profile" element={<Profile />}>
    <Route path="details" element={<ProfileDetails />} />
  </Route>
</Routes>`}
        </pre>

        <div className="bg-blue-100 border-l-4 border-blue-500 p-4 rounded mt-3">
          Nested routes allow paths like <code>/profile/details</code>.
        </div>
      </section>

      {/* Section 7 */}
      <section className="bg-white p-6 rounded-xl shadow mt-8">
        <h2 className="text-2xl font-semibold text-blue-600">7️⃣ useNavigate & useParams</h2>

        <table className="w-full border-collapse mt-4">
          <thead>
            <tr className="bg-blue-100">
              <th className="border p-2">Hook</th>
              <th className="border p-2">Purpose</th>
              <th className="border p-2">Example</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border p-2"><code>useNavigate()</code></td>
              <td className="border p-2">Navigate programmatically</td>
              <td className="border p-2"><pre>{`navigate("/about");`}</pre></td>
            </tr>
            <tr>
              <td className="border p-2"><code>useParams()</code></td>
              <td className="border p-2">Get URL params</td>
              <td className="border p-2">
                <pre>{`// /user/:id
const { id } = useParams();`}</pre>
              </td>
            </tr>
          </tbody>
        </table>
      </section>

      {/* Section 8 */}
      <section className="bg-white p-6 rounded-xl shadow mt-8">
        <h2 className="text-2xl font-semibold text-blue-600">8️⃣ Example Output</h2>

        <ul className="list-disc ml-6 mt-2 space-y-1">
          <li>🏠 `/` → Home Component</li>
          <li>ℹ️ `/about` → About Component</li>
          <li>📞 `/contact` → Contact Component</li>
        </ul>
      </section>

      {/* Section 9 */}
      <section className="bg-white p-6 rounded-xl shadow mt-8">
        <h2 className="text-2xl font-semibold text-blue-600">9️⃣ Summary</h2>

        <ul className="list-disc ml-6 space-y-1">
          <li>Use <code>BrowserRouter</code> at root.</li>
          <li>Use <code>Routes</code> + <code>Route</code> for mapping.</li>
          <li>Use <code>Link</code> for navigation.</li>
          <li>Use <code>useNavigate</code> & <code>useParams</code> for advanced routing.</li>
        </ul>

        <div className="bg-blue-100 border-l-4 border-blue-500 p-4 rounded mt-4">
          <code>BrowserRouter + Routes + Route + Link = React Navigation</code>
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center text-gray-500 mt-10 text-sm">
        🧠 Created by <b>Bhupendra Singh</b> | React Router DOM Notes
      </footer>
    </div>
  );
}
