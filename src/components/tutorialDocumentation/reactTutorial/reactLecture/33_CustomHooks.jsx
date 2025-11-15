import React from "react";

const CustomHooks = () => {
  return (
    <div className="w-full p-4 md:p-6 bg-[#f9fafb] text-gray-800 leading-7">

      {/* Title */}
      <h1 className="text-3xl font-bold text-blue-700 text-center border-b-2 border-blue-500 pb-2 mb-6">
        ⚛️ Custom Hooks in React
      </h1>

      {/* ------------------ 1. INTRODUCTION ------------------ */}
      <section className="bg-white shadow-md rounded-xl p-6 mb-8">
        <h2 className="text-2xl font-semibold text-blue-600">1️⃣ Introduction</h2>

        <div className="bg-blue-100 border-l-4 border-blue-500 p-4 rounded-md mt-3">
          A <b>Custom Hook</b> is a reusable JavaScript function that starts with <code>use</code> 
          and allows you to share logic between components without repeating code.
        </div>

        <h3 className="text-xl font-semibold mt-4">💡 Syntax:</h3>

        <pre className="bg-[#1e293b] text-gray-200 p-4 rounded-lg overflow-x-auto">{`function useCustomHook() {
  // Logic
  return value;
}`}</pre>

        <h3 className="text-xl font-semibold mt-4">✅ Rules for Custom Hooks:</h3>

        <ul className="list-disc ml-6 mt-2">
          <li>Must start with <code>use</code>.</li>
          <li>Can call other hooks like useState, useEffect.</li>
          <li>Return values or functions.</li>
        </ul>
      </section>

      {/* ------------------ 2. WHY USE CUSTOM HOOKS ------------------ */}
      <section className="bg-white shadow-md rounded-xl p-6 mb-8">
        <h2 className="text-2xl font-semibold text-blue-600">2️⃣ Why Use Custom Hooks?</h2>

        <ul className="list-disc ml-6 space-y-1">
          <li>Removes repetitive logic.</li>
          <li>Keeps UI components clean.</li>
          <li>Makes debugging easier.</li>
          <li>Improves reusability.</li>
        </ul>
      </section>

      {/* ------------------ 3. BASIC EXAMPLE ------------------ */}
      <section className="bg-white shadow-md rounded-xl p-6 mb-8">
        <h2 className="text-2xl font-semibold text-blue-600">3️⃣ Basic Example</h2>

        <pre className="bg-[#1e293b] text-gray-200 p-4 rounded-lg overflow-x-auto">{`// useCounter.js
import { useState } from "react";

function useCounter(initialValue = 0) {
  const [count, setCount] = useState(initialValue);

  const increment = () => setCount((prev) => prev + 1);
  const decrement = () => setCount((prev) => prev - 1);
  const reset = () => setCount(initialValue);

  return { count, increment, decrement, reset };
}

export default useCounter;

// CounterComponent.jsx
import React from "react";
import useCounter from "./useCounter";

function CounterComponent() {
  const { count, increment, decrement, reset } = useCounter(5);

  return (
    <div>
      <h3>Counter: {count}</h3>
      <button onClick={increment}>+</button>
      <button onClick={decrement}>-</button>
      <button onClick={reset}>Reset</button>
    </div>
  );
}

export default CounterComponent;`}</pre>
      </section>

      {/* ------------------ 4. useFetch HOOK ------------------ */}
      <section className="bg-white shadow-md rounded-xl p-6 mb-8">
        <h2 className="text-2xl font-semibold text-blue-600">4️⃣ Mini Project 1 — useFetch Hook 🌐</h2>

        <div className="bg-blue-100 p-4 border-l-4 border-blue-500 rounded-md mt-2">
          Custom hook to fetch data and handle loading/error states.
        </div>

        <pre className="bg-[#1e293b] text-gray-200 p-4 rounded-lg overflow-x-auto">{`// useFetch.js
import { useEffect, useState } from "react";

function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await fetch(url);
        if (!response.ok) throw new Error("Failed to fetch");
        const result = await response.json();
        setData(result);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, [url]);

  return { data, loading, error };
}

export default useFetch;

// ExampleComponent.jsx
import React from "react";
import useFetch from "./useFetch";

function ExampleComponent() {
  const { data, loading, error } = useFetch("https://jsonplaceholder.typicode.com/users");

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <ul>
      {data.map((user) => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  );
}

export default ExampleComponent;`}</pre>
      </section>

      {/* ------------------ 5. useLocalStorage HOOK ------------------ */}
      <section className="bg-white shadow-md rounded-xl p-6 mb-8">
        <h2 className="text-2xl font-semibold text-blue-600">5️⃣ Mini Project 2 — useLocalStorage Hook 💾</h2>

        <div className="bg-blue-100 p-4 border-l-4 border-blue-500 rounded-md mt-2">
          Stores & retrieves values in localStorage easily.
        </div>

        <pre className="bg-[#1e293b] text-gray-200 p-4 rounded-lg overflow-x-auto">{`// useLocalStorage.js
import { useState, useEffect } from "react";

function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : initialValue;
  });

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);

  return [value, setValue];
}

export default useLocalStorage;

// Example.jsx
import React from "react";
import useLocalStorage from "./useLocalStorage";

function Example() {
  const [name, setName] = useLocalStorage("username", "");

  return (
    <div>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Enter your name"
      />
      <p>Saved name: {name}</p>
    </div>
  );
}

export default Example;`}</pre>
      </section>

      {/* ------------------ 6. useWindowSize HOOK ------------------ */}
      <section className="bg-white shadow-md rounded-xl p-6 mb-8">
        <h2 className="text-2xl font-semibold text-blue-600">6️⃣ Mini Project 3 — useWindowSize Hook 📱</h2>

        <div className="bg-blue-100 p-4 border-l-4 border-blue-500 rounded-md mt-2">
          Detects window size in real-time.
        </div>

        <pre className="bg-[#1e293b] text-gray-200 p-4 rounded-lg overflow-x-auto">{`// useWindowSize.js
import { useState, useEffect } from "react";

function useWindowSize() {
  const [size, setSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });

  useEffect(() => {
    const handleResize = () => {
      setSize({ width: window.innerWidth, height: window.innerHeight });
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return size;
}

export default useWindowSize;

// Example.jsx
import React from "react";
import useWindowSize from "./useWindowSize";

function Example() {
  const { width, height } = useWindowSize();
  return <p>Screen Size: {width} x {height}</p>;
}

export default Example;`}</pre>
      </section>

      {/* ------------------ 7. useForm HOOK ------------------ */}
      <section className="bg-white shadow-md rounded-xl p-6 mb-8">
        <h2 className="text-2xl font-semibold text-blue-600">7️⃣ Mini Project 4 — useForm Hook 📝</h2>

        <div className="bg-blue-100 p-4 border-l-4 border-blue-500 rounded-md mt-2">
          Simplifies form input handling and resetting.
        </div>

        <pre className="bg-[#1e293b] text-gray-200 p-4 rounded-lg overflow-x-auto">{`// useForm.js
import { useState } from "react";

function useForm(initialValues) {
  const [values, setValues] = useState(initialValues);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues({ ...values, [name]: value });
  };

  const reset = () => setValues(initialValues);

  return { values, handleChange, reset };
}

export default useForm;

// Example.jsx
import React from "react";
import useForm from "./useForm";

function Example() {
  const { values, handleChange, reset } = useForm({ name: "", email: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(\`Name: \${values.name}, Email: \${values.email}\`);
    reset();
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="name" value={values.name} onChange={handleChange} placeholder="Name" />
      <input name="email" value={values.email} onChange={handleChange} placeholder="Email" />
      <button>Submit</button>
    </form>
  );
}

export default Example;`}</pre>
      </section>

      {/* ------------------ SUMMARY ------------------ */}
      <section className="bg-white shadow-md rounded-xl p-6 mb-10">
        <h2 className="text-2xl font-semibold text-blue-600">8️⃣ Summary</h2>

        <ul className="list-disc ml-6">
          <li>Custom hooks reuse logic across components.</li>
          <li>Always start with <code>use</code>.</li>
          <li>Encapsulate logic, keep UI separate.</li>
          <li>Perfect for forms, API calls, window size, etc.</li>
        </ul>

        <div className="bg-blue-100 border-l-4 border-blue-500 p-4 rounded-md mt-4">
          <b>Formula:</b>  
          <code>Logic → Hook → Import → Reuse Anywhere 🔁</code>
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center text-gray-500 text-sm">
        🧠 Created by <b>Bhupendra Singh</b> | Custom Hooks in React Notes
      </footer>
    </div>
  );
};

export default CustomHooks;
