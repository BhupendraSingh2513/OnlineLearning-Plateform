import React from "react";

const UseStateProjects = () => {
  return (
    <div className="min-h-screen bg-[#f9fafb] text-[#1f2937] py-10 px-6 leading-relaxed">

      {/* MAIN TITLE */}
      <h1 className="text-3xl sm:text-4xl font-bold text-center text-[#2563eb] border-b-2 border-blue-400 pb-2 mb-10">
        React <code className="bg-gray-100 px-1 rounded">useState()</code> Hook – Mini Projects
      </h1>

      {/* 1. WHAT IS useState */}
      <section className="bg-white p-8 sm:p-10 rounded-xl shadow-lg mb-8">
        <h2 className="text-2xl font-semibold text-blue-700 mb-3">
          1️⃣ What is <code className="bg-gray-100 px-1 py-0.5 rounded">useState</code>?
        </h2>

        <div className="bg-blue-100 p-4 border-l-4 border-blue-600 rounded mb-6">
          The <code className="bg-gray-200 px-1 py-0.5 rounded">useState</code> Hook allows you to add
          <b> state (data that changes)</b> inside functional components.
        </div>

        <h3 className="text-xl font-semibold text-blue-600 mb-3">🔹 Syntax:</h3>

        <pre className="bg-slate-800 text-slate-200 p-4 rounded-lg overflow-x-auto mb-5">
{`const [state, setState] = useState(initialValue);`}
        </pre>

        <ul className="list-disc ml-6 space-y-2 text-lg">
          <li><code className="bg-gray-200 px-1 py-0.5 rounded">state</code> → Current value</li>
          <li><code className="bg-gray-200 px-1 py-0.5 rounded">setState</code> → Updates the state</li>
          <li><code className="bg-gray-200 px-1 py-0.5 rounded">initialValue</code> → Default value</li>
        </ul>
      </section>

      {/* PROJECT 1 - COUNTER */}
      <section className="bg-white p-8 sm:p-10 rounded-xl shadow-lg mb-8">
        <h2 className="text-2xl font-semibold text-blue-700 mb-3">
          2️⃣ Project 1 – Counter (Increase & Decrease)
        </h2>

        <p className="text-lg mb-4">Increments and decrements a number using buttons.</p>

        <pre className="bg-slate-800 text-slate-200 p-4 rounded-lg overflow-x-auto">
{`import React, { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div style={{ textAlign: 'center' }}>
      <h2>Count: {count}</h2>
      <button onClick={() => setCount(count + 1)}>+ Increase</button>
      &nbsp;
      <button onClick={() => setCount(count - 1)}>- Decrease</button>
      &nbsp;
      <button onClick={() => setCount(0)}>Reset</button>
    </div>
  );
}

export default Counter;`}
        </pre>
      </section>

      {/* PROJECT 2 - INSERT ELEMENT */}
      <section className="bg-white p-8 sm:p-10 rounded-xl shadow-lg mb-8">
        <h2 className="text-2xl font-semibold text-blue-700 mb-3">
          3️⃣ Project 2 – Insert Element in Array
        </h2>

        <pre className="bg-slate-800 text-slate-200 p-4 rounded-lg overflow-x-auto">
{`import React, { useState } from 'react';

function AddElement() {
  const [items, setItems] = useState(["Apple", "Banana"]);

  const addItem = () => {
    setItems([...items, "Orange"]);
  };

  return (
    <div>
      <h2>Fruits List</h2>
      <ul>
        {items.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
      <button onClick={addItem}>Add Fruit</button>
    </div>
  );
}

export default AddElement;`}
        </pre>
      </section>

      {/* PROJECT 3 - USER INPUT INSERT */}
      <section className="bg-white p-8 sm:p-10 rounded-xl shadow-lg mb-8">
        <h2 className="text-2xl font-semibold text-blue-700 mb-3">
          4️⃣ Project 3 – Insert User Input in Array
        </h2>

        <pre className="bg-slate-800 text-slate-200 p-4 rounded-lg overflow-x-auto">
{`import React, { useState } from 'react';

function AddUserInput() {
  const [users, setUsers] = useState([]);
  const [name, setName] = useState("");

  const addUser = () => {
    if (name.trim() !== "") {
      setUsers([...users, name]);
      setName("");
    }
  };

  return (
    <div>
      <h2>User List</h2>
      <input 
        type="text"
        placeholder="Enter name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <button onClick={addUser}>Add User</button>

      <ul>
        {users.map((user, index) => (
          <li key={index}>{user}</li>
        ))}
      </ul>
    </div>
  );
}

export default AddUserInput;`}
        </pre>
      </section>

      {/* PROJECT 4 - LIGHT/DARK MODE */}
      <section className="bg-white p-8 sm:p-10 rounded-xl shadow-lg mb-8">
        <h2 className="text-2xl font-semibold text-blue-700 mb-3">
          5️⃣ Project 4 – Toggle Light/Dark Mode
        </h2>

        <pre className="bg-slate-800 text-slate-200 p-4 rounded-lg overflow-x-auto">
{`import React, { useState } from 'react';

function ThemeToggle() {
  const [dark, setDark] = useState(false);

  const toggleTheme = () => setDark(!dark);

  const themeStyle = {
    backgroundColor: dark ? "#1e293b" : "#f1f5f9",
    color: dark ? "white" : "black",
    padding: "20px",
    textAlign: "center",
    borderRadius: "10px"
  };

  return (
    <div style={themeStyle}>
      <h2>{dark ? "Dark Mode" : "Light Mode"}</h2>
      <button onClick={toggleTheme}>Toggle Mode</button>
    </div>
  );
}

export default ThemeToggle;`}
        </pre>
      </section>

      {/* PROJECT 5 - SHOW/HIDE */}
      <section className="bg-white p-8 sm:p-10 rounded-xl shadow-lg mb-8">
        <h2 className="text-2xl font-semibold text-blue-700 mb-3">
          6️⃣ Project 5 – Show/Hide Text (Conditional Rendering)
        </h2>

        <pre className="bg-slate-800 text-slate-200 p-4 rounded-lg overflow-x-auto">
{`import React, { useState } from 'react';

function ShowHide() {
  const [visible, setVisible] = useState(true);

  return (
    <div>
      <button onClick={() => setVisible(!visible)}>
        {visible ? "Hide" : "Show"} Text
      </button>

      {visible && <p>This text is visible!</p>}
    </div>
  );
}

export default ShowHide;`}
        </pre>
      </section>

      {/* PROJECT 6 - TODO LIST */}
      <section className="bg-white p-8 sm:p-10 rounded-xl shadow-lg mb-8">
        <h2 className="text-2xl font-semibold text-blue-700 mb-3">
          7️⃣ Project 6 – Simple Todo List (Add/Delete Items)
        </h2>

        <pre className="bg-slate-800 text-slate-200 p-4 rounded-lg overflow-x-auto">
{`import React, { useState } from 'react';

function TodoList() {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState([]);

  const addTask = () => {
    if (task.trim()) {
      setTodos([...todos, task]);
      setTask("");
    }
  };

  const deleteTask = (index) => {
    const newTodos = todos.filter((_, i) => i !== index);
    setTodos(newTodos);
  };

  return (
    <div>
      <h2>Todo List</h2>

      <input 
        type="text"
        placeholder="Enter task"
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />
      <button onClick={addTask}>Add</button>

      <ul>
        {todos.map((t, i) => (
          <li key={i}>
            {t} <button onClick={() => deleteTask(i)}>❌</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TodoList;`}
        </pre>
      </section>

      {/* PROJECT 7 - LIKE BUTTON */}
      <section className="bg-white p-8 sm:p-10 rounded-xl shadow-lg mb-8">
        <h2 className="text-2xl font-semibold text-blue-700 mb-3">
          8️⃣ Project 7 – Like Button Counter
        </h2>

        <pre className="bg-slate-800 text-slate-200 p-4 rounded-lg overflow-x-auto">
{`import React, { useState } from 'react';

function LikeButton() {
  const [likes, setLikes] = useState(0);

  return (
    <div>
      <h2>Likes: {likes}</h2>
      <button onClick={() => setLikes(likes + 1)}>👍 Like</button>
    </div>
  );
}

export default LikeButton;`}
        </pre>
      </section>

      {/* PROJECT 8 - RANDOM BG COLOR */}
      <section className="bg-white p-8 sm:p-10 rounded-xl shadow-lg mb-8">
        <h2 className="text-2xl font-semibold text-blue-700 mb-3">
          9️⃣ Project 8 – Change Background Color (Random)
        </h2>

        <pre className="bg-slate-800 text-slate-200 p-4 rounded-lg overflow-x-auto">
{`import React, { useState } from 'react';

function RandomColor() {
  const [color, setColor] = useState("#ffffff");

  const randomColor = () => {
    const hex = "#" + Math.floor(Math.random()*16777215).toString(16);
    setColor(hex);
  };

  return (
    <div style={{
      backgroundColor: color,
      height: "200px",
      textAlign: "center",
      borderRadius: "10px"
    }}>
      <h3>Background: {color}</h3>
      <button onClick={randomColor}>Change Color</button>
    </div>
  );
}

export default RandomColor;`}
        </pre>
      </section>

      {/* PROJECT 9 - FORM HANDLER */}
      <section className="bg-white p-8 sm:p-10 rounded-xl shadow-lg mb-10">
        <h2 className="text-2xl font-semibold text-blue-700 mb-3">
          🔟 Project 9 – Form Input Handler (Track Form Values)
        </h2>

        <pre className="bg-slate-800 text-slate-200 p-4 rounded-lg overflow-x-auto">
{`import React, { useState } from 'react';

function FormHandler() {
  const [formData, setFormData] = useState({
    name: "",
    email: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  return (
    <div>
      <h2>Form Input Tracker</h2>

      <input 
        name="name"
        placeholder="Name"
        value={formData.name}
        onChange={handleChange}
      />

      <input 
        name="email"
        placeholder="Email"
        value={formData.email}
        onChange={handleChange}
      />

      <p><b>Entered Name:</b> {formData.name}</p>
      <p><b>Entered Email:</b> {formData.email}</p>
    </div>
  );
}

export default FormHandler;`}
        </pre>
      </section>

      {/* FOOTER */}
      <footer className="text-center text-gray-600 text-sm mt-12">
        <p>
          ⚛️ React <code className="bg-gray-100 px-1 rounded">useState</code> Projects Collection |
          Created by <b>Bhupendra Singh</b>
        </p>
      </footer>

    </div>
  );
};

export default UseStateProjects;
