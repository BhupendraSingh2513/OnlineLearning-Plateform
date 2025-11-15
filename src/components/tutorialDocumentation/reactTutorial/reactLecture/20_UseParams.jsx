import React from "react";

const UseParams = () => {
  return (
    <div className="bg-gray-100 p-6 md:p-10 text-gray-800 leading-7">
      <h1 className="text-3xl font-bold text-blue-700 text-center border-b-2 border-blue-400 pb-2">
        ⚛️ useParams() in React Router DOM (Notes)
      </h1>

      {/* 1 - Introduction */}
      <section className="bg-white p-6 rounded-xl shadow-md mt-6">
        <h2 className="text-2xl font-bold text-blue-600">1️⃣ Introduction</h2>

        <div className="bg-blue-100 border-l-4 border-blue-600 p-4 rounded mt-4">
          <b>useParams()</b> is a React Router hook used to access{" "}
          <b>URL parameters</b>. Commonly used in dynamic routes like{" "}
          <code>/user/:id</code> or <code>/product/:productId</code>.
        </div>

        <h3 className="font-semibold mt-4">💡 Syntax:</h3>
        <pre className="bg-slate-800 text-gray-200 p-4 rounded-lg overflow-auto">
{`const params = useParams();
console.log(params);`}
        </pre>

        <div className="bg-blue-100 border-l-4 border-blue-600 p-4 rounded mt-4">
          Returns an object containing route parameters as <b>key-value pairs</b>.
        </div>
      </section>

      {/* 2 - Installation */}
      <section className="bg-white p-6 rounded-xl shadow-md mt-6">
        <h2 className="text-2xl font-bold text-blue-600">2️⃣ Installation Requirement</h2>

        <pre className="bg-slate-800 text-gray-200 p-4 rounded-lg overflow-auto">{`npm install react-router-dom`}</pre>

        <p className="mt-3">Wrap your app inside <code>&lt;BrowserRouter&gt;</code>.</p>
      </section>

      {/* 3 - Folder Structure */}
      <section className="bg-white p-6 rounded-xl shadow-md mt-6">
        <h2 className="text-2xl font-bold text-blue-600">3️⃣ Example Folder Structure</h2>

        <pre className="bg-slate-800 text-gray-200 p-4 rounded-lg overflow-auto">
{`src/
├── components/
│   ├── Users.jsx
│   └── UserDetails.jsx
├── App.jsx
└── main.jsx`}
        </pre>
      </section>

      {/* 4 - Dynamic Routing Example */}
      <section className="bg-white p-6 rounded-xl shadow-md mt-6">
        <h2 className="text-2xl font-bold text-blue-600">4️⃣ Example: Dynamic Routing with useParams()</h2>

        {/* NOTE: escaped \${...} so JSX doesn't try to interpolate */}
        <pre className="bg-slate-800 text-gray-200 p-4 rounded-lg overflow-auto">
{`import React from "react";
import { BrowserRouter, Routes, Route, Link, useParams } from "react-router-dom";

function Users() {
  const userList = [
    { id: 1, name: "Aadi" },
    { id: 2, name: "Bhupendra" },
    { id: 3, name: "Priya" }
  ];

  return (
    <div>
      <h2>User List</h2>
      <ul>
        {userList.map((user) => (
          <li key={user.id}>
            <Link to={\`/user/\${user.id}\`}>{user.name}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

function UserDetails() {
  const { id } = useParams(); 
  return (
    <div>
      <h2>User Details</h2>
      <p>User ID: {id}</p>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Users />} />
        <Route path="/user/:id" element={<UserDetails />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;`}
        </pre>

        <div className="bg-blue-100 border-l-4 border-blue-600 p-4 rounded mt-4">
          <b>Explanation:</b>
          <ul className="list-disc ml-6 mt-2">
            <li><code>/user/:id</code> is a dynamic route.</li>
            <li>Clicking a username opens <code>/user/1</code>, <code>/user/2</code>, etc.</li>
            <li><code>useParams()</code> extracts the <b>id</b> from the URL.</li>
          </ul>
        </div>
      </section>

      {/* 5 - Multiple params */}
      <section className="bg-white p-6 rounded-xl shadow-md mt-6">
        <h2 className="text-2xl font-bold text-blue-600">5️⃣ Accessing Multiple Parameters</h2>

        <pre className="bg-slate-800 text-gray-200 p-4 rounded-lg overflow-auto">
{`// Route with multiple parameters
<Route path="/course/:id/:title" element={<CourseDetails />} />

// Component
import { useParams } from "react-router-dom";

function CourseDetails() {
  const { id, title } = useParams();
  return (
    <div>
      <h2>Course Details</h2>
      <p>Course ID: {id}</p>
      <p>Title: {title}</p>
    </div>
  );
}

export default CourseDetails;`}
        </pre>

        <div className="bg-blue-100 border-l-4 border-blue-600 p-4 rounded mt-4">
          Extracts both <b>:id</b> and <b>:title</b> from the URL.
        </div>
      </section>

      {/* 6 - Return value table */}
      <section className="bg-white p-6 rounded-xl shadow-md mt-6">
        <h2 className="text-2xl font-bold text-blue-600">6️⃣ useParams() Return Value</h2>

        <table className="w-full border-collapse mt-4">
          <thead>
            <tr className="bg-blue-100">
              <th className="border p-2">URL</th>
              <th className="border p-2">Route</th>
              <th className="border p-2">Returned Object</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border p-2">/user/10</td>
              <td className="border p-2">/user/:id</td>
              <td className="border p-2">{`{ id: "10" }`}</td>
            </tr>
            <tr>
              <td className="border p-2">/product/45/laptop</td>
              <td className="border p-2">/product/:id/:name</td>
              <td className="border p-2">{`{ id: "45", name: "laptop" }`}</td>
            </tr>
          </tbody>
        </table>
      </section>

      {/* 7 - Use cases */}
      <section className="bg-white p-6 rounded-xl shadow-md mt-6">
        <h2 className="text-2xl font-bold text-blue-600">7️⃣ Real-World Use Cases</h2>

        <ul className="list-disc ml-6">
          <li>🛒 Product details — <code>/product/:id</code></li>
          <li>👤 User profile — <code>/user/:id</code></li>
          <li>📘 Blog article — <code>/blog/:slug</code></li>
          <li>📂 Category filter — <code>/category/:categoryId</code></li>
          <li>🎓 Course details — <code>/course/:id/:title</code></li>
        </ul>
      </section>

      {/* 8 - Best practices */}
      <section className="bg-white p-6 rounded-xl shadow-md mt-6">
        <h2 className="text-2xl font-bold text-blue-600">8️⃣ Tips & Best Practices</h2>

        <ul className="list-disc ml-6">
          <li>Dynamic routes start with <b>:</b> (example: <code>:id</code>).</li>
          <li>Values returned by <code>useParams()</code> are always strings.</li>
          <li>Use with API calls to fetch details by ID.</li>
          <li>Keep param names meaningful: <code>:userId</code>, <code>:slug</code>.</li>
        </ul>
      </section>

      {/* 9 - Summary */}
      <section className="bg-white p-6 rounded-xl shadow-md mt-6">
        <h2 className="text-2xl font-bold text-blue-600">9️⃣ Summary</h2>

        <ul className="list-disc ml-6">
          <li><b>useParams()</b> extracts params from the URL.</li>
          <li>Works with dynamic routes like <code>/user/:id</code>.</li>
          <li>Returns an object → {`{ id: "value" }`}.</li>
          <li>Used for dynamic pages (user, product, blog).</li>
        </ul>

        <div className="bg-blue-100 border-l-4 border-blue-600 p-4 rounded mt-4">
          <b>Formula:</b> Dynamic Route + useParams() = Dynamic Rendering
        </div>
      </section>

      <footer className="text-center mt-10 text-gray-600">
        🧠 Created by <b>Bhupendra Singh</b> | useParams() in React Router Notes
      </footer>
    </div>
  );
};

export default UseParams;
