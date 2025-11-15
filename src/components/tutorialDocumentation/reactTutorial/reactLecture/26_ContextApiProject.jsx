import React from "react";

const ContextApiProject = () => {
  return (
    <div className="max-w-full mx-auto p-4 md:p-6 text-gray-800">

      {/* Title */}
      <h1 className="text-3xl font-bold text-blue-600 text-center border-b-2 border-blue-400 pb-2 mb-6">
        ⚛️ Theme Toggle using Context API in React
      </h1>

      <div className="space-y-8">

        {/* 1. Introduction */}
        <section className="bg-white shadow-md rounded-xl p-5">
          <h2 className="text-2xl font-semibold text-blue-600">1️⃣ Introduction</h2>

          <div className="bg-blue-100 border-l-4 border-blue-500 p-4 rounded-md mt-3">
            The <b>Context API</b> allows you to share data across all components{" "}
            <b>without prop drilling</b>. In this example, we create a global{" "}
            <b>Dark/Light Theme Toggle</b>.
          </div>

          <h3 className="text-xl font-semibold mt-4">💡 Features:</h3>
          <ul className="list-disc ml-6 mt-2 space-y-1">
            <li>Toggle theme using a button</li>
            <li>All components update instantly</li>
            <li>No prop drilling required</li>
          </ul>
        </section>

        {/* 2. Folder Structure */}
        <section className="bg-white shadow-md rounded-xl p-5">
          <h2 className="text-2xl font-semibold text-blue-600">2️⃣ Folder Structure</h2>

          <pre className="bg-gray-900 text-gray-200 p-4 rounded-lg overflow-x-auto mt-4">
{`src/
├── context/
│   └── ThemeContext.jsx
├── components/
│   ├── Navbar.jsx
│   └── Card.jsx
├── App.jsx
└── main.jsx`}
          </pre>
        </section>

        {/* 3. Step-by-Step Implementation */}
        <section className="bg-white shadow-md rounded-xl p-5">
          <h2 className="text-2xl font-semibold text-blue-600">3️⃣ Step-by-Step Implementation</h2>

          <h3 className="text-xl font-semibold mt-3">🧱 Step 1: Create ThemeContext</h3>

          <pre className="bg-gray-900 text-gray-200 p-4 rounded-lg overflow-x-auto">
{`// context/ThemeContext.jsx
import React, { createContext, useState, useContext } from "react";

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState("light");

  const toggleTheme = () => {
    setTheme(prev => prev === "light" ? "dark" : "light");
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

// Custom hook
export const useTheme = () => useContext(ThemeContext);
`}
          </pre>

          <div className="bg-blue-100 border-l-4 border-blue-500 p-4 rounded-md mt-3">
            <b>ThemeProvider</b> wraps your whole app and provides{" "}
            <code>theme</code> & <code>toggleTheme</code> globally.
          </div>
        </section>

        {/* Navbar + Card */}
        <section className="bg-white shadow-md rounded-xl p-5">
          <h2 className="text-2xl font-semibold text-blue-600">4️⃣ Step 2: Use Theme in Components</h2>

          <pre className="bg-gray-900 text-gray-200 p-4 rounded-lg overflow-x-auto">
{`// Navbar.jsx
import React from "react";
import { useTheme } from "../context/ThemeContext";

function Navbar() {
  const { theme, toggleTheme } = useTheme();

  return (
    <nav
      style={{
        backgroundColor: theme === "light" ? "#3b82f6" : "#111827",
        color: "white",
        padding: "15px",
      }}
    >
      <h2>🌐 My Website</h2>
      <button
        onClick={toggleTheme}
        style={{
          backgroundColor: "white",
          color: "#111827",
          borderRadius: "5px",
          padding: "6px 10px",
        }}
      >
        Toggle Theme
      </button>
    </nav>
  );
}

export default Navbar;`}
          </pre>

          <pre className="bg-gray-900 text-gray-200 p-4 rounded-lg overflow-x-auto mt-2">
{`// Card.jsx
import React from "react";
import { useTheme } from "../context/ThemeContext";

function Card() {
  const { theme } = useTheme();

  const cardStyle = {
    backgroundColor: theme === "light" ? "#f9fafb" : "#1f2937",
    color: theme === "light" ? "#111827" : "#f9fafb",
    padding: "20px",
    borderRadius: "10px",
  };

  return (
    <div style={cardStyle}>
      <h3>React Theme Card</h3>
      <p>The theme changes globally using Context API 🌗</p>
    </div>
  );
}

export default Card;`}
          </pre>
        </section>

        {/* Step 3: Wrap App */}
        <section className="bg-white shadow-md rounded-xl p-5">
          <h2 className="text-2xl font-semibold text-blue-600">
            5️⃣ Step 3: Wrap App with ThemeProvider
          </h2>

          <pre className="bg-gray-900 text-gray-200 p-4 rounded-lg overflow-x-auto">
{`// App.jsx
import React from "react";
import { ThemeProvider } from "./context/ThemeContext";
import Navbar from "./components/Navbar";
import Card from "./components/Card";

function App() {
  return (
    <ThemeProvider>
      <Navbar />
      <main style={{ padding: "20px", textAlign: "center" }}>
        <Card />
        <Card />
      </main>
    </ThemeProvider>
  );
}

export default App;`}
          </pre>

          <div className="bg-blue-100 border-l-4 border-blue-500 p-4 rounded-md mt-3">
            Wrapping the app with <code>ThemeProvider</code> gives every component access to the theme.
          </div>
        </section>

        {/* Output */}
        <section className="bg-white shadow-md rounded-xl p-5">
          <h2 className="text-2xl font-semibold text-blue-600">6️⃣ Example Output</h2>

          <pre className="bg-gray-900 text-gray-200 p-4 rounded-lg">
{`🌐 My Website
[Toggle Theme]

Light Mode → white background  
Dark Mode → dark background  

Cards update automatically`}
          </pre>
        </section>

        {/* Summary */}
        <section className="bg-white shadow-md rounded-xl p-5">
          <h2 className="text-2xl font-semibold text-blue-600">8️⃣ Summary</h2>

          <ul className="list-disc ml-6 space-y-1">
            <li>Context API manages global state</li>
            <li>useContext allows any component to access it</li>
            <li>toggleTheme switches dark/light modes</li>
            <li>UI updates instantly across all components</li>
          </ul>

          <div className="bg-blue-100 border-l-4 border-blue-500 p-4 rounded-md mt-4">
            <b>Formula:</b>{" "}
            <code>Context API + useState + useContext = Global Theme Toggle</code>
          </div>
        </section>
      </div>

      <footer className="text-center mt-10 text-gray-500">
        🧠 Created by <b>Bhupendra Singh</b> | Context API Theme Toggle Notes
      </footer>
    </div>
  );
};

export default ContextApiProject;
