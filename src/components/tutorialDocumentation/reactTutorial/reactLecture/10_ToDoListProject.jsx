import React from "react";

const TodoList = () => {
  return (
    <div className="min-h-screen bg-[#f5f6fa] text-[#2f3640] py-10 px-6 leading-relaxed">

      {/* TITLE */}
      <h1 className="text-3xl sm:text-4xl font-bold text-center text-[#273c75] border-b-4 border-[#40739e] pb-2 mb-10">
        Mini Project – To-Do List App (Add / Delete Tasks)
      </h1>

      {/* PROJECT OVERVIEW */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold text-[#192a56] mb-3">📘 Project Overview:</h2>
        <p className="text-lg">
          A <b>To-Do List App</b> helps users manage tasks by allowing them to{" "}
          <b>add</b> new tasks and <b>delete</b> completed ones.
          This project uses <code className="bg-gray-200 px-1 rounded">useState</code> and{" "}
          <b>React events</b> to handle user interactions.
        </p>
      </section>

      {/* CONCEPTS USED */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold text-[#192a56] mb-3">🧠 Concepts Used:</h2>

        <ul className="list-disc ml-6 space-y-2 text-lg">
          <li><b>useState</b> – for managing tasks & input.</li>
          <li><b>onChange</b> – reading input values.</li>
          <li><b>onClick</b> – adding & deleting tasks.</li>
          <li>
            <code className="bg-gray-200 px-1 rounded">filter()</code> – removing items.
          </li>
        </ul>
      </section>

      {/* CODE EXAMPLE */}
      <section className="bg-gray-200 p-5 border-l-4 border-gray-500 rounded mb-10">
        <h2 className="text-2xl font-semibold text-[#192a56] mb-3">💻 Code Example:</h2>

        <pre className="bg-slate-800 text-slate-200 p-4 rounded-lg overflow-x-auto">
{`import React, { useState } from "react";

function TodoApp() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  // Handle adding a task
  const addTask = () => {
    if (task.trim() !== "") {
      setTasks([...tasks, task]);
      setTask("");
    }
  };

  // Handle deleting a task
  const deleteTask = (index) => {
    const newTasks = tasks.filter((_, i) => i !== index);
    setTasks(newTasks);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h2>📝 To-Do List App</h2>

      <input
        type="text"
        value={task}
        placeholder="Enter a task..."
        onChange={(e) => setTask(e.target.value)}
      />

      <button onClick={addTask} style={{ marginLeft: "10px" }}>
        Add Task
      </button>

      <ul style={{ listStyle: "none", marginTop: "20px" }}>
        {tasks.map((item, index) => (
          <li key={index} style={{ marginBottom: "10px" }}>
            {item}
            <button 
              onClick={() => deleteTask(index)} 
              style={{ marginLeft: "10px", color: "red" }}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>

    </div>
  );
}

export default TodoApp;`}
        </pre>
      </section>

      {/* OUTPUT */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold text-[#192a56] mb-3">📄 Output:</h2>

        <ul className="list-disc ml-6 text-lg space-y-2">
          <li>Type a task and click <b>Add Task</b> to insert it.</li>
          <li>Each task appears with a <b>Delete</b> button.</li>
          <li>Click <b>Delete</b> to remove that task.</li>
        </ul>
      </section>

      {/* LOGIC EXPLANATION */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold text-[#192a56] mb-3">⚙️ Logic Explanation:</h2>

        <ul className="list-disc ml-6 text-lg space-y-2">
          <li>
            <code className="bg-gray-200 px-1 rounded">task</code> → stores input text.
          </li>
          <li>
            <code className="bg-gray-200 px-1 rounded">tasks</code> → stores task array.
          </li>
          <li>
            <code className="bg-gray-200 px-1 rounded">addTask()</code> → inserts tasks.
          </li>
          <li>
            <code className="bg-gray-200 px-1 rounded">deleteTask()</code> → removes tasks using{" "}
            <code className="bg-gray-200 px-1 rounded">filter()</code>.
          </li>
        </ul>
      </section>

      {/* KEY POINTS */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold text-[#192a56] mb-3">✅ Key Points:</h2>

        <ul className="list-disc ml-6 text-lg space-y-2">
          <li>Use array state for storing multiple items.</li>
          <li>Never modify state directly — always return a new array.</li>
          <li>Use <code className="bg-gray-200 px-1 rounded">key</code> prop for list items.</li>
        </ul>
      </section>

      {/* CONCLUSION */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold text-[#192a56] mb-3">🔚 Conclusion:</h2>
        <p className="text-lg">
          This To-Do List App is a perfect mini-project to understand{" "}
          <b>state management</b>, <b>event handling</b>, and <b>dynamic rendering</b> in React.
          It builds a strong foundation for creating full CRUD applications.
        </p>
      </section>

    </div>
  );
};

export default TodoList;
