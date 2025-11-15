import React from "react";

function FolderStructure() {
  return (
    <div className="w-full px-4 md:px-10 py-10">

      {/* Heading */}
      <h1 className="text-3xl md:text-4xl font-bold text-center text-blue-700 border-b-2 border-blue-400 pb-3 mb-10">
        📁 React Folder Structure (Components, Hooks, Pages, Context)
      </h1>

      {/* Section 1 */}
      <section className="bg-white p-6 rounded-xl shadow mb-8">
        <h2 className="text-2xl font-semibold text-blue-600 mb-3">1️⃣ Introduction</h2>

        <div className="bg-blue-100 p-4 border-l-4 border-blue-500 rounded mb-3">
          A clean and organized <b>folder structure</b> makes your React project scalable,
          readable, and maintainable. It separates logic (hooks, context), UI (components),
          and pages (route structure).
        </div>

        <ul className="list-disc ml-6">
          <li>Better collaboration among developers</li>
          <li>Easier debugging and updates</li>
          <li>Reusable and modular code</li>
        </ul>
      </section>

      {/* Section 2 */}
      <section className="bg-white p-6 rounded-xl shadow mb-8">
        <h2 className="text-2xl font-semibold text-blue-600 mb-3">2️⃣ Basic Folder Structure</h2>

        <pre className="bg-slate-800 text-slate-200 p-4 rounded-lg overflow-x-auto">
{`my-react-app/
├── public/
│   └── favicon.ico

├── src/
│   ├── assets/              # Images, logos, icons
│   ├── components/          # Reusable UI components
│   ├── pages/               # Route-based pages
│   ├── hooks/               # Custom hooks
│   ├── context/             # Context API files
│   ├── services/            # API logic
│   ├── styles/              # Global CSS
│   ├── App.jsx              # Root component
│   └── main.jsx             # Entry point

├── package.json
└── vite.config.js`}
        </pre>
      </section>

      {/* Section 3 */}
      <section className="bg-white p-6 rounded-xl shadow mb-8">
        <h2 className="text-2xl font-semibold text-blue-600 mb-3">3️⃣ Components Folder</h2>

        <div className="bg-blue-100 p-4 border-l-4 border-blue-500 rounded mb-3">
          Contains reusable UI parts such as buttons, headers, modals, cards, etc.
        </div>

        <pre className="bg-slate-800 text-slate-200 p-4 rounded-lg overflow-x-auto">
{`// components/Header.jsx
import React from "react";

function Header() {
  return (
    <header className="bg-blue-600 text-white p-4 text-center">
      <h1>React App Header</h1>
    </header>
  );
}

export default Header;`}
        </pre>
      </section>

      {/* Section 4 */}
      <section className="bg-white p-6 rounded-xl shadow mb-8">
        <h2 className="text-2xl font-semibold text-blue-600 mb-3">4️⃣ Pages Folder</h2>

        <div className="bg-blue-100 p-4 border-l-4 border-blue-500 rounded mb-3">
          Contains route-level components used with React Router.
        </div>

        <pre className="bg-slate-800 text-slate-200 p-4 rounded-lg overflow-x-auto">
{`// pages/Home.jsx
import React from "react";
import Header from "../components/Header";

function Home() {
  return (
    <div>
      <Header />
      <h2 className="text-center mt-6 text-2xl text-blue-700">
        Welcome to Home Page 🏠
      </h2>
    </div>
  );
}

export default Home;`}
        </pre>
      </section>

      {/* Section 5 */}
      <section className="bg-white p-6 rounded-xl shadow mb-8">
        <h2 className="text-2xl font-semibold text-blue-600 mb-3">5️⃣ Hooks Folder</h2>

        <div className="bg-blue-100 p-4 border-l-4 border-blue-500 rounded mb-3">
          Custom hooks contain reusable logic like fetching, toggling, form handling, etc.
        </div>

        <pre className="bg-slate-800 text-slate-200 p-4 rounded-lg overflow-x-auto">
{`// hooks/useFetch.js
import { useState, useEffect } from "react";

function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(url)
      .then((res) => res.json())
      .then((data) => {
        setData(data);
        setLoading(false);
      });
  }, [url]);

  return { data, loading };
}

export default useFetch;`}
        </pre>
      </section>

      {/* Section 6 */}
      <section className="bg-white p-6 rounded-xl shadow mb-8">
        <h2 className="text-2xl font-semibold text-blue-600 mb-3">6️⃣ Context Folder</h2>

        <div className="bg-blue-100 p-4 border-l-4 border-blue-500 rounded mb-3">
          Used for global state management such as authentication or theme.
        </div>

        <pre className="bg-slate-800 text-slate-200 p-4 rounded-lg overflow-x-auto">
{`// context/AuthContext.jsx
import React, { createContext, useState, useContext } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  const login = (email, password) => {
    if (email === "admin@example.com" && password === "123456") {
      setUser({ name: "Admin", email });
    }
  };

  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);`}
        </pre>
      </section>

      {/* Section 7 */}
      <section className="bg-white p-6 rounded-xl shadow mb-8">
        <h2 className="text-2xl font-semibold text-blue-600 mb-3">7️⃣ Services Folder</h2>

        <div className="bg-blue-100 p-4 border-l-4 border-blue-500 rounded mb-3">
          Contains all API request logic for fetch or Axios.
        </div>

        <pre className="bg-slate-800 text-slate-200 p-4 rounded-lg overflow-x-auto">
{`// services/api.js
import axios from "axios";

const API = axios.create({
  baseURL: "https://jsonplaceholder.typicode.com/",
});

export const getPosts = () => API.get("/posts");
export const createPost = (data) => API.post("/posts", data);`}
        </pre>
      </section>

      {/* Section 8 */}
      <section className="bg-white p-6 rounded-xl shadow mb-8">
        <h2 className="text-2xl font-semibold text-blue-600 mb-3">
          8️⃣ Professional Folder Tree
        </h2>

        <pre className="bg-slate-800 text-slate-200 p-4 rounded-lg overflow-x-auto">
{`src/
├── assets/
├── components/
├── pages/
├── hooks/
├── context/
├── services/
├── utils/
├── styles/
├── App.jsx
└── main.jsx`}
        </pre>
      </section>

      {/* Section 9 */}
      <section className="bg-white p-6 rounded-xl shadow mb-8">
        <h2 className="text-2xl font-semibold text-blue-600 mb-3">
          9️⃣ Tips for Better Structure
        </h2>

        <ul className="list-disc ml-6">
          <li>Keep component files small and focused</li>
          <li>Group related files together (Component + CSS + test)</li>
          <li>Avoid deeply nested folders</li>
          <li>Use index.js for simpler imports</li>
          <li>Follow consistent naming conventions (PascalCase)</li>
        </ul>
      </section>

      <footer className="text-center text-gray-500 mt-10">
        🧠 Created by <b>Bhupendra Singh</b> | React Notes — Folder Structure
      </footer>
    </div>
  );
}

export default FolderStructure;
