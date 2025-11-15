import React from "react";

const UseSelector= () => {
  return (
    <div className="w-full p-4 md:p-6 bg-[#f9fafb] text-gray-800 leading-7">

      {/* Title */}
      <h1 className="text-3xl font-bold text-blue-700 text-center border-b-2 border-blue-500 pb-2 mb-6">
        ⚛️ useSelector() in React Redux (Notes)
      </h1>

      {/* 1. Introduction */}
      <section className="bg-white shadow-md rounded-xl p-6 mb-6">
        <h2 className="text-2xl font-semibold text-blue-600">1️⃣ Introduction</h2>

        <div className="bg-blue-100 border-l-4 border-blue-500 rounded-md p-4 mt-3">
          <b>useSelector()</b> is a React Redux hook used to <b>read data</b> from
          the Redux store.  
          It allows components to access specific state values.
        </div>

        <p className="mt-3">
          It replaces the older <code>connect()</code> method used in
          class-based Redux.
        </p>

        <h3 className="text-xl font-semibold mt-4">💡 Syntax:</h3>

        <pre className="bg-[#1e293b] text-gray-200 p-4 rounded-lg">
{`const result = useSelector((state) => state.sliceName.property);`}
        </pre>

        <div className="bg-blue-100 border-l-4 border-blue-500 rounded-md p-4 mt-3">
          It subscribes to the store and re-renders when selected state changes.
        </div>
      </section>

      {/* 2. Installation */}
      <section className="bg-white shadow-md rounded-xl p-6 mb-6">
        <h2 className="text-2xl font-semibold text-blue-600">2️⃣ Installation Requirement</h2>

        <pre className="bg-[#1e293b] text-gray-200 p-4 rounded-lg">
{`npm install @reduxjs/toolkit react-redux`}
        </pre>
      </section>

      {/* 3. Simple Example */}
      <section className="bg-white shadow-md rounded-xl p-6 mb-6">
        <h2 className="text-2xl font-semibold text-blue-600">
          3️⃣ Simple Example (Counter App)
        </h2>

        {/* Step 1 */}
        <h3 className="text-xl font-semibold mt-4">Step 1️⃣: Create Slice</h3>

        <pre className="bg-[#1e293b] text-gray-200 p-4 rounded-lg overflow-x-auto">
{`// src/features/counter/counterSlice.js
import { createSlice } from "@reduxjs/toolkit";

const counterSlice = createSlice({
  name: "counter",
  initialState: { value: 0 },
  reducers: {
    increment: (state) => { state.value += 1 },
    decrement: (state) => { state.value -= 1 }
  }
});

export const { increment, decrement } = counterSlice.actions;
export default counterSlice.reducer;`}
        </pre>

        {/* Step 2 */}
        <h3 className="text-xl font-semibold mt-6">Step 2️⃣: Configure Store</h3>

        <pre className="bg-[#1e293b] text-gray-200 p-4 rounded-lg overflow-x-auto">
{`// src/app/store.js
import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "../features/counter/counterSlice";

export const store = configureStore({
  reducer: {
    counter: counterReducer,
  },
});`}
        </pre>

        {/* Step 3 */}
        <h3 className="text-xl font-semibold mt-6">Step 3️⃣: Provide Store</h3>

        <pre className="bg-[#1e293b] text-gray-200 p-4 rounded-lg overflow-x-auto">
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
        <h3 className="text-xl font-semibold mt-6">
          Step 4️⃣: Access State with useSelector()
        </h3>

        <pre className="bg-[#1e293b] text-gray-200 p-4 rounded-lg overflow-x-auto">
{`// src/features/counter/Counter.jsx
import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { increment, decrement } from "./counterSlice";

function Counter() {
  const count = useSelector((state) => state.counter.value);
  const dispatch = useDispatch();

  return (
    <div style={{ textAlign: "center" }}>
      <h2>Counter Value: {count}</h2>
      <button onClick={() => dispatch(increment())}>+ Increment</button>
      <button onClick={() => dispatch(decrement())}>- Decrement</button>
    </div>
  );
}

export default Counter;`}
        </pre>

        <div className="bg-blue-100 border-l-4 border-blue-500 rounded-md p-4 mt-3">
          <b>Explanation:</b><br />
          - <code>useSelector()</code> reads <b>counter.value</b> from store.<br />
          - Component automatically re-renders when state changes.
        </div>
      </section>

      {/* 4. Selecting Nested State */}
      <section className="bg-white shadow-md rounded-xl p-6 mb-6">
        <h2 className="text-2xl font-semibold text-blue-600">
          4️⃣ Selecting Nested State
        </h2>

        <pre className="bg-[#1e293b] text-gray-200 p-4 rounded-lg overflow-x-auto">
{`// Example state
{
  user: {
    profile: { name: "Bhupendra", age: 22 },
    settings: { theme: "dark" }
  }
}

// Select nested values
const userName = useSelector((state) => state.user.profile.name);
const theme = useSelector((state) => state.user.settings.theme);`}
        </pre>

        <div className="bg-blue-100 border-l-4 border-blue-500 rounded-md p-4 mt-3">
          Access any nested state using dot notation.
        </div>
      </section>

      {/* 5. Performance Tips */}
      <section className="bg-white shadow-md rounded-xl p-6 mb-6">
        <h2 className="text-2xl font-semibold text-blue-600">5️⃣ Performance Tip</h2>

        <ul className="list-disc ml-6 space-y-1">
          <li>✅ Select only the required state.</li>
          <li>✅ Each <code>useSelector()</code> creates its own subscription.</li>
          <li>❌ Never select entire state objects.</li>
        </ul>

        <h3 className="text-xl font-semibold mt-4">❌ Bad:</h3>
        <pre className="bg-[#1e293b] text-gray-200 p-4 rounded-lg">
{`const state = useSelector((state) => state);`}
        </pre>

        <h3 className="text-xl font-semibold mt-4">✅ Good:</h3>
        <pre className="bg-[#1e293b] text-gray-200 p-4 rounded-lg">
{`const count = useSelector((state) => state.counter.value);`}
        </pre>
      </section>

      {/* 6. Multiple Selectors */}
      <section className="bg-white shadow-md rounded-xl p-6 mb-6">
        <h2 className="text-2xl font-semibold text-blue-600">
          6️⃣ Example: Multiple Selectors
        </h2>

        <pre className="bg-[#1e293b] text-gray-200 p-4 rounded-lg overflow-x-auto">
{`const userName = useSelector((state) => state.user.name);
const cartItems = useSelector((state) => state.cart.items.length);

return (
  <div>
    <p>Hello, {userName}!</p>
    <p>You have {cartItems} items in your cart.</p>
  </div>
);`}
        </pre>

        <div className="bg-blue-100 border-l-4 border-blue-500 rounded-md p-4 mt-3">
          Use multiple selectors for different slices of state.
        </div>
      </section>

      {/* 7. Comparison */}
      <section className="bg-white shadow-md rounded-xl p-6 mb-6">
        <h2 className="text-2xl font-semibold text-blue-600">
          7️⃣ Comparison with useContext()
        </h2>

        <table className="w-full border-collapse mt-4">
          <thead>
            <tr>
              <th className="border p-2 bg-blue-50">Feature</th>
              <th className="border p-2 bg-blue-50">useSelector (Redux)</th>
              <th className="border p-2 bg-blue-50">useContext (React)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border p-2">Scope</td>
              <td className="border p-2">Global centralized store</td>
              <td className="border p-2">Smaller shared context</td>
            </tr>
            <tr>
              <td className="border p-2">Performance</td>
              <td className="border p-2">Optimized, selective re-renders</td>
              <td className="border p-2">Often re-renders whole tree</td>
            </tr>
            <tr>
              <td className="border p-2">Best For</td>
              <td className="border p-2">Auth, cart, complex apps</td>
              <td className="border p-2">Theme, user preferences</td>
            </tr>
          </tbody>
        </table>
      </section>

      {/* 8. Best Practices */}
      <section className="bg-white shadow-md rounded-xl p-6 mb-6">
        <h2 className="text-2xl font-semibold text-blue-600">8️⃣ Best Practices</h2>

        <ul className="list-disc ml-6 space-y-1">
          <li>Use specific selectors.</li>
          <li>Use memoized selectors (reselect) if needed.</li>
          <li>Avoid selecting large objects.</li>
          <li>Organize selectors in separate files for big apps.</li>
        </ul>
      </section>

      {/* 9. Summary */}
      <section className="bg-white shadow-md rounded-xl p-6 mb-10">
        <h2 className="text-2xl font-semibold text-blue-600">9️⃣ Summary</h2>

        <ul className="list-disc ml-6 space-y-1">
          <li><b>useSelector()</b> reads state from Redux store.</li>
          <li>Re-renders when selected state changes.</li>
          <li>Best for accessing specific global state values.</li>
          <li>Use with Redux Toolkit for modern apps.</li>
        </ul>

        <div className="bg-blue-100 border-l-4 border-blue-500 rounded-md p-4 mt-4">
          <b>Formula:</b>{" "}
          <code>useSelector() = Read data from Redux Store (React-Redux Hook)</code>
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center text-gray-500 text-sm">
        🧠 Created by <b>Bhupendra Singh</b> | useSelector() in React Redux Notes
      </footer>
    </div>
  );
};

export default UseSelector;
