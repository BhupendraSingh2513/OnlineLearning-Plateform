import React from "react";

const ReduxMiniProjects = () => {
  return (
    <div className="w-full p-4 md:p-6 bg-[#f9fafb] text-gray-800 leading-7">

      {/* Title */}
      <h1 className="text-3xl font-bold text-blue-700 text-center border-b-2 border-blue-500 pb-2 mb-6">
        ⚛️ 5 Mini Projects using useSelector() & useDispatch()
      </h1>

      {/* ------------------- 1. Counter App ------------------- */}
      <section className="bg-white shadow-md rounded-xl p-6 mb-6">
        <h2 className="text-2xl text-blue-600 font-semibold">1️⃣ Counter App</h2>

        <div className="bg-blue-100 p-4 mt-3 border-l-4 border-blue-500 rounded-md">
          📊 Simple project demonstrating increment, decrement and reset.
        </div>

        <pre className="bg-[#1e293b] text-gray-200 p-4 rounded-lg overflow-x-auto mt-4">
{`// counterSlice.js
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

        <pre className="bg-[#1e293b] text-gray-200 p-4 rounded-lg overflow-x-auto mt-4">
{`// Counter.jsx
import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { increment, decrement, reset } from "./counterSlice";

function Counter() {
  const count = useSelector((state) => state.counter.value);
  const dispatch = useDispatch();

  return (
    <div>
      <h2>Counter: {count}</h2>
      <button onClick={() => dispatch(increment())}>+</button>
      <button onClick={() => dispatch(decrement())}>-</button>
      <button onClick={() => dispatch(reset())}>Reset</button>
    </div>
  );
}

export default Counter;`}
        </pre>
      </section>

      {/* ------------------- 2. Todo List ------------------- */}
      <section className="bg-white shadow-md rounded-xl p-6 mb-6">
        <h2 className="text-2xl text-blue-600 font-semibold">2️⃣ Todo List</h2>

        <div className="bg-blue-100 p-4 mt-3 border-l-4 border-blue-500 rounded-md">
          ✅ Add & remove tasks dynamically using Redux.
        </div>

        <pre className="bg-[#1e293b] text-gray-200 p-4 rounded-lg overflow-x-auto mt-4">
{`// todoSlice.js
import { createSlice } from "@reduxjs/toolkit";

const todoSlice = createSlice({
  name: "todos",
  initialState: [],
  reducers: {
    addTodo: (state, action) => {
      state.push({ id: Date.now(), text: action.payload });
    },
    removeTodo: (state, action) =>
      state.filter(todo => todo.id !== action.payload)
  }
});

export const { addTodo, removeTodo } = todoSlice.actions;
export default todoSlice.reducer;`}
        </pre>

        <pre className="bg-[#1e293b] text-gray-200 p-4 rounded-lg overflow-x-auto mt-4">
{`// TodoApp.jsx
import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { addTodo, removeTodo } from "./todoSlice";

function TodoApp() {
  const todos = useSelector((state) => state.todos);
  const dispatch = useDispatch();
  const [task, setTask] = useState("");

  return (
    <div>
      <input 
        value={task}
        onChange={(e) => setTask(e.target.value)}
        placeholder="Add Task"
      />
      <button onClick={() => { dispatch(addTodo(task)); setTask(""); }}>
        Add
      </button>

      <ul>
        {todos.map(todo => (
          <li key={todo.id}>
            {todo.text}
            <button onClick={() => dispatch(removeTodo(todo.id))}>❌</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TodoApp;`}
        </pre>
      </section>

      {/* ------------------- 3. Theme Switcher ------------------- */}
      <section className="bg-white shadow-md rounded-xl p-6 mb-6">
        <h2 className="text-2xl text-blue-600 font-semibold">
          3️⃣ Theme Switcher (Light / Dark Mode)
        </h2>

        <div className="bg-blue-100 p-4 mt-3 border-l-4 border-blue-500 rounded-md">
          🌗 Toggle theme globally using Redux.
        </div>

        <pre className="bg-[#1e293b] text-gray-200 p-4 rounded-lg overflow-x-auto mt-4">
{`// themeSlice.js
import { createSlice } from "@reduxjs/toolkit";

const themeSlice = createSlice({
  name: "theme",
  initialState: { mode: "light" },
  reducers: {
    toggleTheme: (state) => {
      state.mode = state.mode === "light" ? "dark" : "light";
    }
  }
});

export const { toggleTheme } = themeSlice.actions;
export default themeSlice.reducer;`}
        </pre>

        <pre className="bg-[#1e293b] text-gray-200 p-4 rounded-lg overflow-x-auto mt-4">
{`// ThemeApp.jsx
import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { toggleTheme } from "./themeSlice";

function ThemeApp() {
  const mode = useSelector((state) => state.theme.mode);
  const dispatch = useDispatch();

  const styles = {
    backgroundColor: mode === "light" ? "#fff" : "#111",
    color: mode === "light" ? "#111" : "#fff",
    height: "100vh",
    textAlign: "center",
    paddingTop: "50px"
  };

  return (
    <div style={styles}>
      <h2>Current Theme: {mode}</h2>
      <button onClick={() => dispatch(toggleTheme())}>Toggle Theme</button>
    </div>
  );
}

export default ThemeApp;`}
        </pre>
      </section>

      {/* ------------------- 4. Shopping Cart ------------------- */}
      <section className="bg-white shadow-md rounded-xl p-6 mb-6">
        <h2 className="text-2xl text-blue-600 font-semibold">4️⃣ Shopping Cart</h2>

        <div className="bg-blue-100 p-4 mt-3 border-l-4 border-blue-500 rounded-md">
          🛒 Add / Remove items globally using Redux.
        </div>

        <pre className="bg-[#1e293b] text-gray-200 p-4 rounded-lg overflow-x-auto mt-4">
{`// cartSlice.js
import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",
  initialState: [],
  reducers: {
    addItem: (state, action) => { state.push(action.payload) },
    removeItem: (state, action) =>
      state.filter(item => item.id !== action.payload)
  }
});

export const { addItem, removeItem } = cartSlice.actions;
export default cartSlice.reducer;`}
        </pre>

        <pre className="bg-[#1e293b] text-gray-200 p-4 rounded-lg overflow-x-auto mt-4">
{`// CartApp.jsx
import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { addItem, removeItem } from "./cartSlice";

function CartApp() {
  const cart = useSelector((state) => state.cart);
  const dispatch = useDispatch();

  const product = { id: 1, name: "Laptop", price: 70000 };

  return (
    <div>
      <h2>🛒 Shopping Cart</h2>

      <button onClick={() => dispatch(addItem(product))}>
        Add Laptop
      </button>

      <ul>
        {cart.map(item => (
          <li key={item.id}>
            {item.name} - ₹{item.price}
            <button onClick={() => dispatch(removeItem(item.id))}>❌</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default CartApp;`}
        </pre>
      </section>

      {/* ------------------- 5. Like Counter ------------------- */}
      <section className="bg-white shadow-md rounded-xl p-6 mb-8">
        <h2 className="text-2xl text-blue-600 font-semibold">
          5️⃣ Like Counter (Social Post)
        </h2>

        <div className="bg-blue-100 p-4 mt-3 border-l-4 border-blue-500 rounded-md">
          ❤️ Global like counter using Redux hooks.
        </div>

        <pre className="bg-[#1e293b] text-gray-200 p-4 rounded-lg overflow-x-auto mt-4">
{`// likeSlice.js
import { createSlice } from "@reduxjs/toolkit";

const likeSlice = createSlice({
  name: "likes",
  initialState: { count: 0 },
  reducers: {
    addLike: (state) => { state.count += 1 },
    removeLike: (state) => { state.count -= 1 }
  }
});

export const { addLike, removeLike } = likeSlice.actions;
export default likeSlice.reducer;`}
        </pre>

        <pre className="bg-[#1e293b] text-gray-200 p-4 rounded-lg overflow-x-auto mt-4">
{`// LikeButton.jsx
import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { addLike, removeLike } from "./likeSlice";

function LikeButton() {
  const count = useSelector((state) => state.likes.count);
  const dispatch = useDispatch();

  return (
    <div>
      <h2>Post Likes: ❤️ {count}</h2>
      <button onClick={() => dispatch(addLike())}>Like</button>
      <button onClick={() => dispatch(removeLike())}>Unlike</button>
    </div>
  );
}

export default LikeButton;`}
        </pre>
      </section>

      <footer className="text-center text-gray-500 text-sm">
        🧠 Created by <b>Bhupendra Singh</b> | 5 Mini Projects using useSelector() & useDispatch()
      </footer>
    </div>
  );
};

export default ReduxMiniProjects;
