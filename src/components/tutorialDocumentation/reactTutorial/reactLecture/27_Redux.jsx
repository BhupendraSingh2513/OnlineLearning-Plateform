import React from "react";

const Redux = () => {
  return (
    <div className="w-full p-4 md:p-6 bg-[#f9fafb] text-gray-800 leading-7">

      {/* Main Title */}
      <h1 className="text-3xl font-bold text-blue-700 text-center border-b-2 border-blue-500 pb-2 mb-6">
        ⚛️ React Redux (State Management) - Notes
      </h1>

      {/* -------------------- 1. Introduction -------------------- */}
      <section className="bg-white shadow-md rounded-xl p-6 mb-6">
        <h2 className="text-2xl font-semibold text-blue-600">1️⃣ Introduction</h2>

        <div className="bg-blue-100 border-l-4 border-blue-500 p-4 rounded-md mt-3">
          <b>Redux</b> is a <b>state management library</b> for JavaScript apps —
          commonly used with React. It manages & centralizes the state inside a
          single <b>store</b>.
        </div>

        <p className="mt-3">
          React components often share data. Passing props or using Context can become
          complex for large apps — Redux solves this with a 
          <b> predictable global state container</b>.
        </p>
      </section>

      {/* -------------------- 2. Why Redux -------------------- */}
      <section className="bg-white shadow-md rounded-xl p-6 mb-6">
        <h2 className="text-2xl font-semibold text-blue-600">2️⃣ Why Use Redux?</h2>

        <ul className="list-disc ml-6 mt-2 space-y-1">
          <li>✅ One global store (single source of truth)</li>
          <li>✅ Easy state sharing across components</li>
          <li>✅ Predictable & debuggable updates</li>
          <li>✅ Ideal for large apps (auth, cart, dashboards, etc.)</li>
        </ul>
      </section>

      {/* -------------------- 3. Core Concepts -------------------- */}
      <section className="bg-white shadow-md rounded-xl p-6 mb-6">
        <h2 className="text-2xl font-semibold text-blue-600">3️⃣ Core Concepts</h2>

        <table className="w-full border-collapse mt-4">
          <thead>
            <tr>
              <th className="border p-2 bg-blue-50">Concept</th>
              <th className="border p-2 bg-blue-50">Description</th>
            </tr>
          </thead>
          <tbody>
            <tr><td className="border p-2"><b>Store</b></td><td className="border p-2">Centralized state container.</td></tr>
            <tr><td className="border p-2"><b>Action</b></td><td className="border p-2">JS object describing an event.</td></tr>
            <tr><td className="border p-2"><b>Reducer</b></td><td className="border p-2">Pure function to update state.</td></tr>
            <tr><td className="border p-2"><b>Dispatch</b></td><td className="border p-2">Sends actions to reducer.</td></tr>
            <tr><td className="border p-2"><b>Selector</b></td><td className="border p-2">Reads data from store.</td></tr>
          </tbody>
        </table>
      </section>

      {/* -------------------- 4. Installation -------------------- */}
      <section className="bg-white shadow-md rounded-xl p-6 mb-6">
        <h2 className="text-2xl font-semibold text-blue-600">4️⃣ Installation</h2>

        <pre className="bg-[#1e293b] text-gray-200 p-4 rounded-lg">
{`npm install @reduxjs/toolkit react-redux`}
        </pre>

        <div className="note-box bg-blue-100 border-l-4 border-blue-500 rounded-md p-4 mt-3">
          🧠 Modern React uses <b>Redux Toolkit</b> — easier and faster.
        </div>
      </section>

      {/* -------------------- 5. Folder Structure -------------------- */}
      <section className="bg-white shadow-md rounded-xl p-6 mb-6">
        <h2 className="text-2xl font-semibold text-blue-600">5️⃣ Folder Structure Example</h2>

        <pre className="bg-[#1e293b] text-gray-200 p-4 rounded-lg">
{`src/
├── app/
│   └── store.js
├── features/
│   └── counter/
│       ├── counterSlice.js
│       └── Counter.jsx
├── App.jsx
└── main.jsx`}
        </pre>
      </section>

      {/* -------------------- 6. Step-by-Step Setup -------------------- */}
      <section className="bg-white shadow-md rounded-xl p-6 mb-6">
        <h2 className="text-2xl font-semibold text-blue-600">
          6️⃣ Step-by-Step Redux Setup Example (Counter App)
        </h2>

        {/* Step 1 */}
        <h3 className="text-xl font-semibold mt-4">Step 1️⃣: Create Store</h3>
        <pre className="bg-[#1e293b] text-gray-200 p-4 rounded-lg">
{`// src/app/store.js
import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "../features/counter/counterSlice";

export const store = configureStore({
  reducer: {
    counter: counterReducer,
  },
});`}
        </pre>

        {/* Step 2 */}
        <h3 className="text-xl font-semibold mt-6">Step 2️⃣: Create Slice</h3>
        <pre className="bg-[#1e293b] text-gray-200 p-4 rounded-lg">
{`// src/features/counter/counterSlice.js
import { createSlice } from "@reduxjs/toolkit";

const counterSlice = createSlice({
  name: "counter",
  initialState: { value: 0 },
  reducers: {
    increment: (state) => { state.value += 1 },
    decrement: (state) => { state.value -= 1 },
    reset: (state) => { state.value = 0 }
  }
});

export const { increment, decrement, reset } = counterSlice.actions;
export default counterSlice.reducer;`}
        </pre>

        {/* Step 3 */}
        <h3 className="text-xl font-semibold mt-6">Step 3️⃣: Provide Store to App</h3>
        <pre className="bg-[#1e293b] text-gray-200 p-4 rounded-lg">
{`// src/main.jsx
import React from "react";
import ReactDOM from "react-dom/client";
import { Provider } from "react-redux";
import { store } from "./app/store";
import App from "./App";

ReactDOM.createRoot(document.getElementById("root")).render(
  <Provider store={store}>
    <App />
  </Provider>
);`}
        </pre>

        {/* Step 4 */}
        <h3 className="text-xl font-semibold mt-6">Step 4️⃣: Use Redux State in Component</h3>
        <pre className="bg-[#1e293b] text-gray-200 p-4 rounded-lg overflow-x-auto">
{`// src/features/counter/Counter.jsx
import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { increment, decrement, reset } from "./counterSlice";

function Counter() {
  const count = useSelector((state) => state.counter.value);
  const dispatch = useDispatch();

  return (
    <div style={{ textAlign: "center" }}>
      <h2>Counter: {count}</h2>
      <button onClick={() => dispatch(increment())}>+ Increment</button>
      <button onClick={() => dispatch(decrement())}>- Decrement</button>
      <button onClick={() => dispatch(reset())}>Reset</button>
    </div>
  );
}

export default Counter;`}
        </pre>

        <div className="bg-blue-100 border-l-4 border-blue-500 rounded-md p-4 mt-3">
          ✅ Uses <code>useSelector</code> to read state & <code>useDispatch</code> to update it.
        </div>
      </section>

      {/* -------------------- 7. Hooks -------------------- */}
      <section className="bg-white shadow-md rounded-xl p-6 mb-6">
        <h2 className="text-2xl font-semibold text-blue-600">7️⃣ Important Redux Hooks</h2>

        <table className="w-full border-collapse mt-4">
          <thead>
            <tr>
              <th className="border p-2 bg-blue-50">Hook</th>
              <th className="border p-2 bg-blue-50">Purpose</th>
              <th className="border p-2 bg-blue-50">Example</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border p-2"><code>useSelector()</code></td>
              <td className="border p-2">Read data from store.</td>
              <td className="border p-2"><code>const value = useSelector(s ={`>`} s.counter.value)</code></td>
            </tr>
            <tr>
              <td className="border p-2"><code>useDispatch()</code></td>
              <td className="border p-2">Send actions.</td>
              <td className="border p-2"><code>dispatch(increment())</code></td>
            </tr>
          </tbody>
        </table>
      </section>

      {/* -------------------- 8. Advantages -------------------- */}
      <section className="bg-white shadow-md rounded-xl p-6 mb-6">
        <h2 className="text-2xl font-semibold text-blue-600">8️⃣ Redux Toolkit Advantages</h2>

        <ul className="list-disc ml-6 space-y-1">
          <li>✅ Reduces boilerplate code</li>
          <li>✅ Built-in <b>Immer</b> for immutable updates</li>
          <li>✅ Built-in async support (Thunk)</li>
          <li>✅ Combines reducer + actions → <b>slices</b></li>
        </ul>
      </section>

      {/* -------------------- 9. Use Cases -------------------- */}
      <section className="bg-white shadow-md rounded-xl p-6 mb-6">
        <h2 className="text-2xl font-semibold text-blue-600">9️⃣ Real-World Use Cases</h2>

        <ul className="list-disc ml-6 space-y-1">
          <li>🛒 E-commerce Cart</li>
          <li>🔐 Authentication</li>
          <li>🌗 Global Theme</li>
          <li>📊 Dashboard State</li>
          <li>📰 API Data Caching</li>
        </ul>
      </section>

      {/* -------------------- 10. Summary -------------------- */}
      <section className="bg-white shadow-md rounded-xl p-6 mb-8">
        <h2 className="text-2xl font-semibold text-blue-600">🔟 Summary</h2>

        <ul className="list-disc ml-6 space-y-1">
          <li>Redux manages global app state.</li>
          <li>Redux Toolkit simplifies reducers & actions.</li>
          <li><code>useSelector()</code> reads state.</li>
          <li><code>useDispatch()</code> sends actions.</li>
        </ul>

        <div className="bg-blue-100 border-l-4 border-blue-500 rounded-md p-4 mt-4">
          <b>Formula:</b>  
          <code>Store + Reducer + Action + Dispatch = Global State (Redux)</code>
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center text-gray-500 text-sm">
        🧠 Created by <b>Bhupendra Singh</b> | React Redux Notes
      </footer>
    </div>
  );
};

export default Redux;
