import React from "react";

const CrudProjects = () => {
  return (
    <div className="w-full p-5 md:p-10 bg-gray-50 text-gray-800">
      {/* Title */}
      <h1 className="text-3xl md:text-4xl font-bold text-blue-600 text-center border-b-4 border-blue-500 pb-3 mb-10">
        ⚛️ React CRUD Projects Notes (4 Mini Projects)
      </h1>

      {/* -------------------------------------------------------------------- */}
      {/* 1️⃣ Project 1 */}
      {/* -------------------------------------------------------------------- */}
      <section className="bg-white p-6 rounded-xl shadow mb-10">
        <h2 className="text-2xl font-bold text-blue-600">1️⃣ To-Do List (Local CRUD)</h2>
        
        <div className="note-box bg-blue-100 p-4 border-l-4 border-blue-500 rounded mt-3">
          A simple CRUD app using <b>React useState()</b>.  
          No backend — everything is stored locally.
        </div>

        <h3 className="text-xl font-semibold mt-4">🧠 Key Concepts:</h3>
        <ul className="list-disc ml-6">
          <li>CRUD using local state</li>
          <li>useState for managing list</li>
          <li>Conditional Add/Edit logic</li>
        </ul>

        <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto mt-4">
{`// TodoApp.jsx
import React, { useState } from "react";

function TodoApp() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  const addTask = () => {
    if (!task.trim()) return;
    if (editIndex !== null) {
      const updated = [...tasks];
      updated[editIndex] = task;
      setTasks(updated);
      setEditIndex(null);
    } else {
      setTasks([...tasks, task]);
    }
    setTask("");
  };

  const deleteTask = (i) => setTasks(tasks.filter((_, index) => index !== i));

  const editTask = (i) => {
    setTask(tasks[i]);
    setEditIndex(i);
  };

  return (
    <div className="p-6 max-w-lg mx-auto">
      <h1 className="text-3xl font-bold text-blue-600 mb-4">📝 To-Do App</h1>
      <div className="flex gap-2 mb-4">
        <input
          type="text"
          value={task}
          onChange={(e) => setTask(e.target.value)}
          placeholder="Enter task"
          className="border p-2 rounded w-full"
        />
        <button onClick={addTask} className="bg-blue-500 text-white px-4 py-2 rounded">
          {editIndex !== null ? "Update" : "Add"}
        </button>
      </div>

      <ul>
        {tasks.map((t, i) => (
          <li key={i} className="flex justify-between p-2 border-b">
            {t}
            <div>
              <button onClick={() => editTask(i)} className="bg-yellow-400 text-white px-2 py-1 mr-2 rounded">Edit</button>
              <button onClick={() => deleteTask(i)} className="bg-red-500 text-white px-2 py-1 rounded">Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TodoApp;`}
        </pre>
      </section>

      {/* -------------------------------------------------------------------- */}
      {/* 2️⃣ Project 2 */}
      {/* -------------------------------------------------------------------- */}
      <section className="bg-white p-6 rounded-xl shadow mb-10">
        <h2 className="text-2xl font-bold text-blue-600">2️⃣ Contact Manager (CRUD + API)</h2>

        <div className="note-box bg-blue-100 p-4 border-l-4 border-blue-500 rounded mt-3">
          Intermediate CRUD app using <b>JSONPlaceholder API</b>.  
          Demonstrates GET, POST, PUT, DELETE.
        </div>

        <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto mt-4">
{`// ContactManager.jsx
import React, { useState, useEffect } from "react";

function ContactManager() {
  const [contacts, setContacts] = useState([]);
  const [name, setName] = useState("");
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users?_limit=5")
      .then((res) => res.json())
      .then(setContacts);
  }, []);

  const addContact = () => {
    if (!name) return;
    fetch("https://jsonplaceholder.typicode.com/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name }),
    })
      .then((res) => res.json())
      .then((newContact) => setContacts([newContact, ...contacts]));
    setName("");
  };

  const updateContact = (id) => {
    fetch(\`https://jsonplaceholder.typicode.com/users/\${id}\`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name }),
    })
      .then((res) => res.json())
      .then((data) => {
        setContacts((prev) => prev.map((c) => (c.id === id ? data : c)));
        setEditId(null);
        setName("");
      });
  };

  const deleteContact = (id) => {
    fetch(\`https://jsonplaceholder.typicode.com/users/\${id}\`, {
      method: "DELETE",
    }).then(() =>
      setContacts((prev) => prev.filter((c) => c.id !== id))
    );
  };

  return (
    <div className="p-6">
      <h1 className="text-3xl text-blue-600 mb-4">📞 Contact Manager</h1>
      <div className="flex gap-3 mb-4">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Name"
          className="border p-2 rounded w-1/2"
        />
        <button
          onClick={() => (editId ? updateContact(editId) : addContact())}
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          {editId ? "Update" : "Add"}
        </button>
      </div>

      <ul className="max-w-lg mx-auto">
        {contacts.map((c) => (
          <li key={c.id} className="flex justify-between p-2 border-b">
            {c.name}
            <div>
              <button
                onClick={() => {
                  setName(c.name);
                  setEditId(c.id);
                }}
                className="bg-yellow-400 text-white px-2 py-1 mr-2 rounded"
              >
                Edit
              </button>
              <button
                onClick={() => deleteContact(c.id)}
                className="bg-red-500 text-white px-2 py-1 rounded"
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ContactManager;`}
        </pre>
      </section>

      {/* -------------------------------------------------------------------- */}
      {/* 3️⃣ Project 3 */}
      {/* -------------------------------------------------------------------- */}
      <section className="bg-white p-6 rounded-xl shadow mb-10">
        <h2 className="text-2xl font-bold text-blue-600">3️⃣ Student Dashboard (CRUD + Validation)</h2>

        <div className="note-box bg-blue-100 p-4 border-l-4 border-blue-500 rounded mt-3">
          Demonstrates CRUD with <b>form validation</b> and table layout.
        </div>

        <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto mt-4">
{`// StudentDashboard.jsx
import React, { useState } from "react";

function StudentDashboard() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({ name: "", grade: "" });
  const [editIndex, setEditIndex] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.grade) return alert("All fields required!");

    if (editIndex !== null) {
      const updated = [...students];
      updated[editIndex] = form;
      setStudents(updated);
      setEditIndex(null);
    } else {
      setStudents([...students, form]);
    }
    setForm({ name: "", grade: "" });
  };

  const handleEdit = (index) => {
    setForm(students[index]);
    setEditIndex(index);
  };

  const handleDelete = (index) =>
    setStudents(students.filter((_, i) => i !== index));

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold text-blue-600 mb-4 text-center">
        🎓 Student Dashboard
      </h1>

      <form onSubmit={handleSubmit} className="flex gap-3 mb-4">
        <input
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          placeholder="Name"
          className="border p-2 rounded w-1/2"
        />
        <input
          value={form.grade}
          onChange={(e) => setForm({ ...form, grade: e.target.value })}
          placeholder="Grade"
          className="border p-2 rounded w-1/2"
        />
        <button className="bg-blue-500 text-white px-4 py-2 rounded">
          {editIndex !== null ? "Update" : "Add"}
        </button>
      </form>

      <table className="w-full border text-left">
        <thead className="bg-blue-100">
          <tr>
            <th className="p-2 border">Name</th>
            <th className="p-2 border">Grade</th>
            <th className="p-2 border">Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map((s, i) => (
            <tr key={i}>
              <td className="p-2 border">{s.name}</td>
              <td className="p-2 border">{s.grade}</td>
              <td className="p-2 border">
                <button
                  onClick={() => handleEdit(i)}
                  className="bg-yellow-400 text-white px-2 py-1 mr-2 rounded"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(i)}
                  className="bg-red-500 text-white px-2 py-1 rounded"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default StudentDashboard;`}
        </pre>
      </section>

      {/* -------------------------------------------------------------------- */}
      {/* 4️⃣ Project 4 */}
      {/* -------------------------------------------------------------------- */}
      <section className="bg-white p-6 rounded-xl shadow mb-10">
        <h2 className="text-2xl font-bold text-blue-600">4️⃣ Blog Manager (Full CRUD + API)</h2>

        <div className="note-box bg-blue-100 p-4 border-l-4 border-blue-500 rounded mt-3">
          Advanced CRUD project — full integration with JSONPlaceholder.
        </div>

        <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto mt-4">
{`// BlogManager.jsx
import React, { useState, useEffect } from "react";

function BlogManager() {
  const [blogs, setBlogs] = useState([]);
  const [form, setForm] = useState({ title: "", body: "" });
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts?_limit=5")
      .then((res) => res.json())
      .then(setBlogs);
  }, []);

  const createBlog = () => {
    fetch("https://jsonplaceholder.typicode.com/posts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    })
      .then((res) => res.json())
      .then((data) => setBlogs([data, ...blogs]));
    setForm({ title: "", body: "" });
  };

  const updateBlog = () => {
    fetch(\`https://jsonplaceholder.typicode.com/posts/\${editId}\`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    })
      .then((res) => res.json())
      .then((data) => {
        setBlogs((prev) => prev.map((b) => (b.id === editId ? data : b)));
        setEditId(null);
        setForm({ title: "", body: "" });
      });
  };

  const deleteBlog = (id) => {
    fetch(\`https://jsonplaceholder.typicode.com/posts/\${id}\`, {
      method: "DELETE",
    }).then(() =>
      setBlogs((prev) => prev.filter((b) => b.id !== id))
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    editId ? updateBlog() : createBlog();
  };

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold text-blue-600 mb-4 text-center">📰 Blog Manager</h1>

      <form onSubmit={handleSubmit} className="space-y-2 mb-4">
        <input
          placeholder="Blog Title"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          className="border p-2 w-full rounded"
        />

        <textarea
          placeholder="Write content..."
          value={form.body}
          onChange={(e) => setForm({ ...form, body: e.target.value })}
          className="border p-2 w-full rounded"
        ></textarea>

        <button className="bg-blue-500 text-white px-4 py-2 rounded">
          {editId ? "Update" : "Add"} Blog
        </button>
      </form>

      {blogs.map((b) => (
        <div key={b.id} className="p-4 border rounded mb-3 shadow">
          <h3 className="text-xl font-bold">{b.title}</h3>
          <p>{b.body}</p>
          <div className="flex gap-2 mt-2">
            <button
              onClick={() => {
                setForm({ title: b.title, body: b.body });
                setEditId(b.id);
              }}
              className="bg-yellow-400 text-white px-3 py-1 rounded"
            >
              Edit
            </button>

            <button
              onClick={() => deleteBlog(b.id)}
              className="bg-red-500 text-white px-3 py-1 rounded"
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default BlogManager;`}
        </pre>
      </section>

      <footer className="text-center mt-12 text-gray-600">
        🧠 Created by <b>Bhupendra Singh</b> | React CRUD Projects Notes (Tailwind + API)
      </footer>
    </div>
  );
};

export default CrudProjects;
