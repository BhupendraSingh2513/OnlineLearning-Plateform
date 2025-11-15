import React from "react";

const LoginMock = () => {
  return (
    <div className="w-full px-4 md:px-10 py-6">
      <h1 className="text-center text-3xl font-bold text-blue-700 border-b-4 border-blue-500 pb-3 mb-8">
        🔐 React Login Mock (Context API + LocalStorage + Tailwind)
      </h1>

      {/* Section 1 */}
      <section className="bg-white p-6 rounded-xl shadow mb-6">
        <h2 className="text-2xl font-semibold text-blue-600 mb-2">1️⃣ Overview</h2>
        <div className="bg-blue-100 p-4 border-l-4 border-blue-500 rounded mb-3">
          Build a simple Login/Logout system using <b>React Context API</b> and{" "}
          <b>LocalStorage</b>. Once logged in, data persists even after reload.
        </div>
        <ul className="list-disc ml-6">
          <li>🌐 Mock login using hardcoded credentials</li>
          <li>🧠 Context for global auth state</li>
          <li>💾 LocalStorage for persistence</li>
          <li>🎨 Tailwind for styling</li>
        </ul>
      </section>

      {/* Section 2 */}
      <section className="bg-white p-6 rounded-xl shadow mb-6">
        <h2 className="text-2xl font-semibold text-blue-600 mb-2">
          2️⃣ Folder Structure
        </h2>

        <pre className="bg-gray-900 text-gray-100 p-4 rounded">
{`src/
├── context/
│   └── AuthContext.jsx
├── components/
│   ├── LoginForm.jsx
│   └── Dashboard.jsx
├── App.jsx
└── main.jsx`}
        </pre>
      </section>

      {/* Section 3 */}
      <section className="bg-white p-6 rounded-xl shadow mb-6">
        <h2 className="text-2xl font-semibold text-blue-600 mb-3">
          3️⃣ Auth Context Setup
        </h2>

        <pre className="bg-gray-900 text-gray-100 p-4 rounded overflow-x-auto">
{`// context/AuthContext.jsx
import React, { createContext, useState, useContext, useEffect } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem("user");
    return stored ? JSON.parse(stored) : null;
  });

  const login = (email, password) => {
    if (email === "admin@example.com" && password === "123456") {
      const userData = { name: "Admin User", email };
      setUser(userData);
      localStorage.setItem("user", JSON.stringify(userData));
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);`}
        </pre>

        <div className="bg-blue-100 p-4 border-l-4 border-blue-500 rounded mt-3">
          ✅ Loads logged-in user from LocalStorage automatically.
        </div>
      </section>

      {/* Section 4 */}
      <section className="bg-white p-6 rounded-xl shadow mb-6">
        <h2 className="text-2xl font-semibold text-blue-600 mb-3">
          4️⃣ Login Form Component
        </h2>

        <pre className="bg-gray-900 text-gray-100 p-4 rounded overflow-x-auto">
{`// components/LoginForm.jsx
import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";

function LoginForm() {
  const { login } = useAuth();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const success = login(form.email, form.password);
    if (!success) setError("Invalid credentials ❌");
  };

  return (
    <div className="flex justify-center items-center min-h-screen">
      <form className="bg-white p-6 rounded-lg shadow-lg w-80 text-center" onSubmit={handleSubmit}>
        <h2 className="text-2xl font-bold text-blue-600 mb-4">🔐 Login</h2>
        
        <input type="email" placeholder="Email" className="border p-2 mb-3 w-full rounded"
          value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        
        <input type="password" placeholder="Password" className="border p-2 mb-3 w-full rounded"
          value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
        
        {error && <p className="text-red-500 text-sm mb-2">{error}</p>}

        <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded w-full hover:bg-blue-600">
          Login
        </button>
      </form>
    </div>
  );
}

export default LoginForm;`}
        </pre>
      </section>

      {/* Section 5 */}
      <section className="bg-white p-6 rounded-xl shadow mb-6">
        <h2 className="text-2xl font-semibold text-blue-600 mb-3">
          5️⃣ Dashboard Component
        </h2>

        <pre className="bg-gray-900 text-gray-100 p-4 rounded overflow-x-auto">
{`// components/Dashboard.jsx
import React from "react";
import { useAuth } from "../context/AuthContext";

function Dashboard() {
  const { user, logout } = useAuth();

  return (
    <div className="flex flex-col justify-center items-center min-h-screen text-center">
      <h1 className="text-3xl font-bold text-green-600">
        Welcome, {user.name} 👋
      </h1>

      <p className="text-gray-600 mb-4">Email: {user.email}</p>

      <button onClick={logout} className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600">
        Logout
      </button>
    </div>
  );
}

export default Dashboard;`}
        </pre>
      </section>

      {/* Section 6 */}
      <section className="bg-white p-6 rounded-xl shadow mb-6">
        <h2 className="text-2xl font-semibold text-blue-600 mb-3">6️⃣ App.jsx</h2>

        <pre className="bg-gray-900 text-gray-100 p-4 rounded overflow-x-auto">
{`// App.jsx
import React from "react";
import { useAuth, AuthProvider } from "./context/AuthContext";
import LoginForm from "./components/LoginForm";
import Dashboard from "./components/Dashboard";

function MainApp() {
  const { user } = useAuth();
  return user ? <Dashboard /> : <LoginForm />;
}

function App() {
  return (
    <AuthProvider>
      <MainApp />
    </AuthProvider>
  );
}

export default App;`}
        </pre>
      </section>

      {/* Section 7 */}
      <section className="bg-white p-6 rounded-xl shadow mb-6">
        <h2 className="text-2xl font-semibold text-blue-600 mb-3">
          7️⃣ Output & Working
        </h2>

        <div className="bg-blue-100 p-4 border-l-4 border-blue-500 rounded">
          ✅ Use <code>admin@example.com</code> + <code>123456</code>  
          <br />
          ✅ Login persists using LocalStorage  
          <br />
          ✅ Logout clears user + storage  
          <br />
          ✅ Refresh → Still logged in  
        </div>
      </section>

      {/* Section 8 */}
      <section className="bg-white p-6 rounded-xl shadow mb-6">
        <h2 className="text-2xl font-semibold text-blue-600 mb-3">
          8️⃣ Concepts Used
        </h2>
        <ul className="list-disc ml-6">
          <li>Context API → Global authentication state</li>
          <li>LocalStorage → Persistent session</li>
          <li>Tailwind CSS → Styling</li>
          <li>Conditional rendering → Show Login/Dashboard</li>
        </ul>
      </section>

      <footer className="text-center text-gray-500 py-4">
        🧠 Created by <b>Bhupendra Singh</b> | React Login Mock (Context + LocalStorage)
      </footer>
    </div>
  );
};

export default LoginMock;
