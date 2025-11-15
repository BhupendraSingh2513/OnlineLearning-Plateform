import React from "react";

export default function UseNavigate() {
  return (
    <div className="bg-gray-50 text-gray-800 p-6 md:p-10">
      <h1 className="text-3xl md:text-4xl font-bold text-blue-600 text-center border-b-4 border-blue-400 pb-3">
        🚀 useNavigate() in React Router DOM
      </h1>

      {/* Section 1 */}
      <section className="bg-white p-6 rounded-xl shadow-md mt-8">
        <h2 className="text-2xl font-semibold text-blue-600 mb-3">1️⃣ Introduction</h2>

        <div className="bg-blue-100 border-l-4 border-blue-500 p-4 rounded mb-4">
          The <b>useNavigate()</b> hook in React Router v6+ is used for{" "}
          <b>programmatic navigation</b>.  
          It allows you to navigate between pages without using a &lt;Link&gt; or &lt;NavLink&gt;.
        </div>

        <h3 className="font-semibold text-lg mb-2">💡 Syntax:</h3>
        <pre className="bg-gray-900 text-gray-200 p-4 rounded-lg overflow-x-auto">
{`const navigate = useNavigate();
navigate("/about");`}
        </pre>

        <div className="bg-blue-100 border-l-4 border-blue-500 p-4 rounded mt-4">
          It replaces the old <code>useHistory()</code> hook from React Router v5.
        </div>
      </section>

      {/* Section 2 */}
      <section className="bg-white p-6 rounded-xl shadow-md mt-6">
        <h2 className="text-2xl font-semibold text-blue-600 mb-3">2️⃣ Installation Requirement</h2>

        <pre className="bg-gray-900 text-gray-200 p-4 rounded-lg overflow-x-auto">
{`npm install react-router-dom`}
        </pre>

        <p className="mt-3">
          Ensure your app is wrapped in <code>&lt;BrowserRouter&gt;</code>.
        </p>
      </section>

      {/* Section 3 */}
      <section className="bg-white p-6 rounded-xl shadow-md mt-6">
        <h2 className="text-2xl font-semibold text-blue-600 mb-3">3️⃣ Basic Example</h2>

        <pre className="bg-gray-900 text-gray-200 p-4 rounded-lg overflow-x-auto">
{`import React from "react";
import { useNavigate } from "react-router-dom";

function HomePage() {
  const navigate = useNavigate();

  return (
    <div>
      <h2>Welcome to Home Page</h2>
      <button onClick={() => navigate("/about")}>Go to About</button>
    </div>
  );
}

export default HomePage;`}
        </pre>

        <div className="bg-blue-100 border-l-4 border-blue-500 p-4 rounded mt-4">
          ✅ Clicking the button navigates to the About page without refreshing.
        </div>
      </section>

      {/* Section 4 */}
      <section className="bg-white p-6 rounded-xl shadow-md mt-6">
        <h2 className="text-2xl font-semibold text-blue-600 mb-3">
          4️⃣ Different Types of Navigation
        </h2>

        <div className="overflow-x-auto">
          <table className="w-full border border-gray-300 mt-3">
            <thead>
              <tr className="bg-blue-100">
                <th className="border px-3 py-2">Type</th>
                <th className="border px-3 py-2">Description</th>
                <th className="border px-3 py-2">Example</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border px-3 py-2">➡️ Navigate to Page</td>
                <td className="border px-3 py-2">Go to route</td>
                <td className="border px-3 py-2"><code>navigate("/contact")</code></td>
              </tr>
              <tr>
                <td className="border px-3 py-2">🔙 Go Back</td>
                <td className="border px-3 py-2">Previous page</td>
                <td className="border px-3 py-2"><code>navigate(-1)</code></td>
              </tr>
              <tr>
                <td className="border px-3 py-2">🔁 Go Forward</td>
                <td className="border px-3 py-2">Next page</td>
                <td className="border px-3 py-2"><code>navigate(1)</code></td>
              </tr>
              <tr>
                <td className="border px-3 py-2">📦 Replace</td>
                <td className="border px-3 py-2">Replace current history</td>
                <td className="border px-3 py-2">
                  <code>navigate("/dashboard", {"{ replace: true }"})</code>
                </td>
              </tr>
              <tr>
                <td className="border px-3 py-2">📨 Pass State</td>
                <td className="border px-3 py-2">Send data</td>
                <td className="border px-3 py-2">
                  <code>navigate("/profile", {"{ state: { userId: 101 } }"})</code>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Section 5 */}
      <section className="bg-white p-6 rounded-xl shadow-md mt-6">
        <h2 className="text-2xl font-semibold text-blue-600 mb-3">5️⃣ Accessing Passed State</h2>

        <pre className="bg-gray-900 text-gray-200 p-4 rounded-lg overflow-x-auto">
{`import { useLocation } from "react-router-dom";

function Profile() {
  const location = useLocation();
  console.log(location.state.userId);

  return <h2>User ID: {location.state.userId}</h2>;
}

export default Profile;`}
        </pre>

        <div className="bg-blue-100 border-l-4 border-blue-500 p-4 rounded mt-4">
          🔹 <b>useLocation()</b> lets you read the state passed through navigation.
        </div>
      </section>

      {/* Section 6 */}
      <section className="bg-white p-6 rounded-xl shadow-md mt-6">
        <h2 className="text-2xl font-semibold text-blue-600 mb-3">
          6️⃣ Full Example (Navigation Flow)
        </h2>

        <pre className="bg-gray-900 text-gray-200 p-4 rounded-lg overflow-x-auto">
{`import React from "react";
import { BrowserRouter, Routes, Route, useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();
  return (
    <div>
      <h2>Home Page</h2>
      <button onClick={() => navigate("/about")}>Go to About</button>
    </div>
  );
}

function About() {
  const navigate = useNavigate();
  return (
    <div>
      <h2>About Page</h2>
      <button onClick={() => navigate(-1)}>🔙 Go Back</button>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;`}
        </pre>

        <div className="bg-blue-100 border-l-4 border-blue-500 p-4 rounded mt-4">
          ✅ Home → About → Back → Home transitions smoothly.
        </div>
      </section>

      {/* Section 7 */}
      <section className="bg-white p-6 rounded-xl shadow-md mt-6">
        <h2 className="text-2xl font-semibold text-blue-600 mb-3">7️⃣ Real-World Use Cases</h2>
        <ul className="list-disc ml-6 space-y-2">
          <li>🔐 Redirect user after login</li>
          <li>❌ Navigate when data is missing</li>
          <li>🛒 Go to checkout page</li>
          <li>📤 Send state between pages</li>
        </ul>
      </section>

      {/* Section 8 */}
      <section className="bg-white p-6 rounded-xl shadow-md mt-6">
        <h2 className="text-2xl font-semibold text-blue-600 mb-3">8️⃣ Summary</h2>
        <ul className="list-disc ml-6 space-y-2">
          <li><code>useNavigate()</code> enables programmatic navigation.</li>
          <li>Replaces <code>useHistory()</code> from React Router v5.</li>
          <li>Supports forward, back, replace & state navigation.</li>
          <li>Essential for dynamic routing.</li>
        </ul>

        <div className="bg-blue-100 border-l-4 border-blue-500 p-4 rounded mt-4">
          ✅ <b>Formula:</b>  
          <code>useNavigate() + Event = Dynamic Routing Control</code>
        </div>
      </section>

      <footer className="text-center text-gray-500 mt-10 text-sm">
        🧠 Created by <b>Bhupendra Singh</b> | useNavigate() in React Router Notes
      </footer>
    </div>
  );
}
