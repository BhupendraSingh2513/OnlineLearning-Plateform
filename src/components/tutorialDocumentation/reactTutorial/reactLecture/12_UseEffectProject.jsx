import React from "react";

export default function UseEffectProject() {
  return (
    <div className="bg-gray-100 min-h-screen p-5 md:p-10 text-gray-800">
      
      {/* Title */}
      <h1 className="text-3xl md:text-4xl font-bold text-blue-600 text-center border-b-4 border-blue-400 pb-3">
        React <code>useEffect()</code> Hook - Mini Projects
      </h1>

      {/* Section 1 */}
      <section className="bg-white p-6 mt-6 rounded-xl shadow">
        <h2 className="text-2xl font-semibold text-blue-600">🔹 What is useEffect?</h2>

        <div className="bg-blue-100 border-l-4 border-blue-500 p-4 my-3 rounded">
          The <b>useEffect</b> Hook lets you perform <b>side effects</b> in functional
          components — like fetching data, updating DOM, setting timers, or handling subscriptions.
        </div>

        <h3 className="font-semibold mt-4">📘 Syntax:</h3>

        <pre className="bg-slate-900 text-gray-200 p-4 rounded-lg overflow-x-auto mt-2">
{`useEffect(() => {
  // Side Effect (runs after render)
  return () => {
    // Cleanup (optional)
  };
}, [dependencies]);`}
        </pre>

        <ul className="list-disc ml-6 mt-4">
          <li><b>No dependency</b>: runs after every render.</li>
          <li><b>Empty dependency []</b>: runs once (on mount).</li>
          <li><b>With dependencies</b>: runs only when those values change.</li>
        </ul>
      </section>

      {/* Project 1 */}
      <section className="bg-white p-6 mt-6 rounded-xl shadow">
        <h2 className="text-2xl font-semibold text-blue-600">1️⃣ Update Page Title on Click</h2>

        <div className="bg-blue-100 border-l-4 border-blue-500 p-4 my-3 rounded">
          <b>Concept:</b> Run effect whenever a value changes.
        </div>

        <pre className="bg-slate-900 text-gray-200 p-4 rounded-lg overflow-x-auto">
{`import { useState, useEffect } from "react";

function TitleUpdater() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    document.title = \`Clicked \${count} times\`;
  }, [count]);

  return (
    <div>
      <h2>Clicked {count} times</h2>
      <button onClick={() => setCount(count + 1)}>Click Me</button>
    </div>
  );
}`}
        </pre>

        <p className="mt-3">🧠 <b>Learned:</b> Runs whenever <code>count</code> changes — updates page title dynamically.</p>
      </section>

      {/* Project 2 */}
      <section className="bg-white p-6 mt-6 rounded-xl shadow">
        <h2 className="text-2xl font-semibold text-blue-600">2️⃣ Fetch API Data on Mount</h2>

        <div className="bg-blue-100 border-l-4 border-blue-500 p-4 my-3 rounded">
          <b>Concept:</b> Fetch data only once when the component loads.
        </div>

        <pre className="bg-slate-900 text-gray-200 p-4 rounded-lg overflow-x-auto">
{`import { useState, useEffect } from "react";

function UserData() {
  const [user, setUser] = useState({});

  useEffect(() => {
    fetch("https://randomuser.me/api/")
      .then(res => res.json())
      .then(data => setUser(data.results[0]));
  }, []);

  return (
    <div>
      <h2>User Data</h2>
      {user.name ? (
        <p>{user.name.first} {user.name.last}</p>
      ) : (
        <p>Loading...</p>
      )}
    </div>
  );
}`}
        </pre>

        <p className="mt-3">🧠 <b>Learned:</b> Runs only once (on mount). Perfect for API calls.</p>
      </section>

      {/* Project 3 */}
      <section className="bg-white p-6 mt-6 rounded-xl shadow">
        <h2 className="text-2xl font-semibold text-blue-600">3️⃣ Live Clock (Timer)</h2>

        <div className="bg-blue-100 border-l-4 border-blue-500 p-4 my-3 rounded">
          <b>Concept:</b> Using intervals with cleanup.
        </div>

        <pre className="bg-slate-900 text-gray-200 p-4 rounded-lg overflow-x-auto">
{`import { useState, useEffect } from "react";

function Clock() {
  const [time, setTime] = useState(new Date().toLocaleTimeString());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date().toLocaleTimeString());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <h2>Current Time: {time}</h2>
  );
}`}
        </pre>

        <p className="mt-3">🧠 <b>Learned:</b> Cleanup prevents memory leaks.</p>
      </section>

      {/* Project 4 */}
      <section className="bg-white p-6 mt-6 rounded-xl shadow">
        <h2 className="text-2xl font-semibold text-blue-600">4️⃣ Save Theme to Local Storage</h2>

        <div className="bg-blue-100 border-l-4 border-blue-500 p-4 my-3 rounded">
          <b>Concept:</b> Sync state with localStorage.
        </div>

        <pre className="bg-slate-900 text-gray-200 p-4 rounded-lg overflow-x-auto">
{`import { useState, useEffect } from "react";

function ThemeSaver() {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("theme") || "light";
  });

  useEffect(() => {
    localStorage.setItem("theme", theme);
  }, [theme]);

  return (
    <div style={{
      backgroundColor: theme === "dark" ? "#222" : "#fff",
      color: theme === "dark" ? "#fff" : "#000",
      height: "100vh"
    }}>
      <h2>Current Theme: {theme}</h2>
      <button onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>
        Toggle Theme
      </button>
    </div>
  );
}`}
        </pre>

        <p className="mt-3">🧠 <b>Learned:</b> Theme stays saved after reload.</p>
      </section>

      {/* Project 5 */}
      <section className="bg-white p-6 mt-6 rounded-xl shadow">
        <h2 className="text-2xl font-semibold text-blue-600">5️⃣ Window Resize Tracker</h2>

        <div className="bg-blue-100 border-l-4 border-blue-500 p-4 my-3 rounded">
          <b>Concept:</b> Event listener + cleanup.
        </div>

        <pre className="bg-slate-900 text-gray-200 p-4 rounded-lg overflow-x-auto">
{`import { useState, useEffect } from "react";

function WindowSize() {
  const [width, setWidth] = useState(window.innerWidth);

  useEffect(() => {
    const resize = () => setWidth(window.innerWidth);

    window.addEventListener("resize", resize);

    return () => window.removeEventListener("resize", resize);
  }, []);

  return <h2>Window width: {width}px</h2>;
}`}
        </pre>

        <p className="mt-3">🧠 <b>Learned:</b> Cleanup removes event listener.</p>
      </section>

      {/* Project 6 */}
      <section className="bg-white p-6 mt-6 rounded-xl shadow">
        <h2 className="text-2xl font-semibold text-blue-600">6️⃣ Live Search Filter</h2>

        <div className="bg-blue-100 border-l-4 border-blue-500 p-4 my-3 rounded">
          <b>Concept:</b> Trigger effect on state update.
        </div>

        <pre className="bg-slate-900 text-gray-200 p-4 rounded-lg overflow-x-auto">
{`import { useState, useEffect } from "react";

function SearchFilter() {
  const [search, setSearch] = useState("");
  const [items] = useState(["Apple", "Banana", "Orange", "Mango"]);
  const [filtered, setFiltered] = useState(items);

  useEffect(() => {
    setFiltered(items.filter(item =>
      item.toLowerCase().includes(search.toLowerCase())
    ));
  }, [search]);

  return (
    <div>
      <input 
        value={search}
        onChange={e => setSearch(e.target.value)}
        placeholder="Search fruits..."
      />
      <ul>
        {filtered.map((item, i) => <li key={i}>{item}</li>)}
      </ul>
    </div>
  );
}`}
        </pre>

        <p className="mt-3">🧠 <b>Learned:</b> Effect responds to input changes.</p>
      </section>

      {/* Summary */}
      <section className="bg-white p-6 mt-6 rounded-xl shadow">
        <h2 className="text-2xl font-semibold text-blue-600">📊 Summary Table</h2>

        <table className="w-full border-collapse mt-3">
          <thead>
            <tr className="bg-blue-100">
              <th className="border p-2">Project</th>
              <th className="border p-2">Purpose</th>
              <th className="border p-2">Concept</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border p-2">1️⃣ Title Updater</td>
              <td className="border p-2">Change title</td>
              <td className="border p-2">Dependency array</td>
            </tr>
            <tr>
              <td className="border p-2">2️⃣ Fetch API</td>
              <td className="border p-2">Load data once</td>
              <td className="border p-2">[] empty dependency</td>
            </tr>
            <tr>
              <td className="border p-2">3️⃣ Clock</td>
              <td className="border p-2">Timer</td>
              <td className="border p-2">Cleanup</td>
            </tr>
            <tr>
              <td className="border p-2">4️⃣ Theme Saver</td>
              <td className="border p-2">Save preference</td>
              <td className="border p-2">localStorage sync</td>
            </tr>
            <tr>
              <td className="border p-2">5️⃣ Window Size</td>
              <td className="border p-2">Track resize</td>
              <td className="border p-2">Event cleanup</td>
            </tr>
            <tr>
              <td className="border p-2">6️⃣ Search Filter</td>
              <td className="border p-2">Live filter</td>
              <td className="border p-2">State-based effect</td>
            </tr>
          </tbody>
        </table>
      </section>

      {/* Footer */}
      <footer className="text-center text-gray-600 text-sm mt-6">
        📘 React useEffect Hook Notes | Created by <b>Bhupendra Singh</b>
      </footer>

    </div>
  );
}
