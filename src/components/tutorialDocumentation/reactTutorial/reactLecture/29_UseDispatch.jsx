import React from "react";

const UseDispatch = () => {
  return (
    <div className="w-full p-4 md:p-6 bg-[#f9fafb] text-gray-800 leading-7">

      {/* Title */}
      <h1 className="text-3xl font-bold text-blue-700 text-center border-b-2 border-blue-500 pb-2 mb-6">
        ⚛️ useDispatch() in React Redux (Notes)
      </h1>

      {/* 1. Introduction */}
      <section className="bg-white shadow-md rounded-xl p-6 mb-6">
        <h2 className="text-2xl font-semibold text-blue-600">1️⃣ Introduction</h2>

        <div className="bg-blue-100 p-4 border-l-4 border-blue-500 rounded-md mt-3">
          The <b>useDispatch()</b> hook is used to <b>send actions</b> to the Redux store.
          It is the primary method to update global state.
        </div>

        <p className="mt-3">
          Whenever you want to change Redux state, you must “dispatch” an <b>action</b>.
        </p>

        <h3 className="text-xl font-semibold mt-4">💡 Syntax:</h3>
        <pre className="bg-[#1e293b] text-gray-200 p-4 rounded-lg">
{`const dispatch = useDispatch();
dispatch(actionName());`}
        </pre>
      </section>

      {/* 2. Installation */}
      <section className="bg-white shadow-md rounded-xl p-6 mb-6">
        <h2 className="text-2xl font-semibold text-blue-600">2️⃣ Installation</h2>

        <pre className="bg-[#1e293b] text-gray-200 p-4 rounded-lg">
{`npm install @reduxjs/toolkit react-redux`}
        </pre>
      </section>

      {/* 3. How Dispatch Works */}
      <section className="bg-white shadow-md rounded-xl p-6 mb-6">
        <h2 className="text-2xl font-semibold text-blue-600">3️⃣ How Dispatch Works</h2>

        <table className="w-full border-collapse mt-4">
          <thead>
            <tr>
              <th className="border p-2 bg-blue-50">Step</th>
              <th className="border p-2 bg-blue-50">Description</th>
            </tr>
          </thead>
          <tbody>
            <tr><td className="border p-2">1️⃣ Dispatch Action</td><td className="border p-2">Component calls <code>dispatch(action)</code></td></tr>
            <tr><td className="border p-2">2️⃣ Reducer Handles Action</td><td className="border p-2">Reducer updates state based on action type</td></tr>
            <tr><td className="border p-2">3️⃣ Store Updates</td><td className="border p-2">Store updates the global state</td></tr>
            <tr><td className="border p-2">4️⃣ Re-render</td><td className="border p-2">Subscribed components re-render</td></tr>
          </tbody>
        </table>
      </section>

      {/* 4. Example: Counter App */}
      <section className="bg-white shadow-md rounded-xl p-6 mb-6">
        <h2 className="text-2xl font-semibold text-blue-600">
          4️⃣ Example: Counter App using useDispatch()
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
    decrement: (state) => { state.value -= 1 },
    reset: (state) => { state.value = 0 }
  }
});

export const { increment, decrement, reset } = counterSlice.actions;
export default counterSlice.reducer;`}
        </pre>

        {/* Step 2 */}
        <h3 className="text-xl font-semibold mt-6">Step 2️⃣: Setup Store</h3>
        <pre className="bg-[#1e293b] text-gray-200 p-4 rounded-lg">
{`// src/app/store.js
import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "../features/counter/counterSlice";

export const store = configureStore({
  reducer: { counter: counterReducer }
});`}
        </pre>

        {/* Step 3 */}
        <h3 className="text-xl font-semibold mt-6">Step 3️⃣: Provide Store</h3>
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
        <h3 className="text-xl font-semibold mt-6">Step 4️⃣: Dispatch Actions</h3>
        <pre className="bg-[#1e293b] text-gray-200 p-4 rounded-lg overflow-x-auto">
{`// src/features/counter/Counter.jsx
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { increment, decrement, reset } from "./counterSlice";

function Counter() {
  const count = useSelector((state) => state.counter.value);
  const dispatch = useDispatch();

  return (
    <div style={{ textAlign: "center" }}>
      <h2>Count: {count}</h2>
      <button onClick={() => dispatch(increment())}>+</button>
      <button onClick={() => dispatch(decrement())}>-</button>
      <button onClick={() => dispatch(reset())}>Reset</button>
    </div>
  );
}

export default Counter;`}
        </pre>

        <div className="bg-blue-100 p-4 border-l-4 border-blue-500 rounded-md mt-3">
          <b>Explanation:</b><br />
          - <code>dispatch(increment())</code> sends action to reducer.<br />
          - Reducer updates <b>state.counter.value</b>.<br />
          - Component re-renders automatically.
        </div>
      </section>

      {/* 5. Dispatch with Parameters */}
      <section className="bg-white shadow-md rounded-xl p-6 mb-6">
        <h2 className="text-2xl font-semibold text-blue-600">
          5️⃣ Dispatch with Parameters
        </h2>

        <pre className="bg-[#1e293b] text-gray-200 p-4 rounded-lg">
{`// Slice
addByAmount: (state, action) => {
  state.value += action.payload;
},

// Component
<button onClick={() => dispatch(addByAmount(5))}>Add 5</button>`}
        </pre>

        <div className="note-box bg-blue-100 border-l-4 border-blue-500 p-4 rounded-md mt-3">
          You can pass dynamic values using <b>payload</b>.
        </div>
      </section>

      {/* 6. Async Dispatch */}
      <section className="bg-white shadow-md rounded-xl p-6 mb-6">
        <h2 className="text-2xl font-semibold text-blue-600">
          6️⃣ Dispatching Asynchronous Actions (API Calls)
        </h2>

        <pre className="bg-[#1e293b] text-gray-200 p-4 rounded-lg overflow-x-auto">
{`import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

// Async Thunk
export const fetchUsers = createAsyncThunk("users/fetch", async () => {
  const res = await fetch("https://jsonplaceholder.typicode.com/users");
  return res.json();
});

const userSlice = createSlice({
  name: "users",
  initialState: { data: [], loading: false },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => { state.loading = true })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchUsers.rejected, (state) => { state.loading = false })
  },
});

export default userSlice.reducer;`}
        </pre>

        <pre className="bg-[#1e293b] text-gray-200 p-4 rounded-lg overflow-x-auto">
{`// Component
import { useDispatch, useSelector } from "react-redux";
import { fetchUsers } from "./userSlice";

function UserList() {
  const dispatch = useDispatch();
  const { data, loading } = useSelector((state) => state.users);

  return (
    <div>
      <button onClick={() => dispatch(fetchUsers())}>Load Users</button>
      {loading ? <p>Loading...</p> : (
        <ul>
          {data.map(user => <li key={user.id}>{user.name}</li>)}
        </ul>
      )}
    </div>
  );
}

export default UserList;`}
        </pre>

        <div className="bg-blue-100 border-l-4 border-blue-500 rounded-md p-4 mt-3">
          Async thunks handle API calls, loading, success & error states.
        </div>
      </section>

      {/* 7. Best Practices */}
      <section className="bg-white shadow-md rounded-xl p-6 mb-6">
        <h2 className="text-2xl font-semibold text-blue-600">7️⃣ Best Practices</h2>

        <ul className="list-disc ml-6 space-y-1">
          <li>Use <code>dispatch()</code> for all state updates.</li>
          <li>Keep reducers clean using Redux Toolkit slices.</li>
          <li>Use custom hooks to avoid deep component dispatching.</li>
          <li>Combine <code>useSelector()</code> and <code>useDispatch()</code> for cleaner logic.</li>
        </ul>
      </section>

      {/* 8. Summary */}
      <section className="bg-white shadow-md rounded-xl p-6 mb-10">
        <h2 className="text-2xl font-semibold text-blue-600">8️⃣ Summary</h2>

        <ul className="list-disc ml-6 space-y-1">
          <li><b>useDispatch()</b> sends actions to the Redux store.</li>
          <li>Reducers update the state based on action types.</li>
          <li>Dispatch supports both sync + async actions.</li>
          <li>It works together with <code>useSelector()</code> for full Redux workflow.</li>
        </ul>

        <div className="bg-blue-100 border-l-4 border-blue-500 rounded-md p-4 mt-4">
          <b>Formula:</b>{" "}
          <code>useDispatch() + useSelector() = Complete Redux State Management</code>
        </div>
      </section>

      <footer className="text-center text-gray-500 text-sm">
        🧠 Created by <b>Bhupendra Singh</b> | useDispatch() in React Redux Notes
      </footer>
    </div>
  );
};

export default UseDispatch;
