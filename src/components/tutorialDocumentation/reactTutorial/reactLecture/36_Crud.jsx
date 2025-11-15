import React from "react";

const Crud = () => {
  return (
    <div className="w-full p-5 md:p-7 bg-[#f9fafb] text-gray-800 leading-7">

      {/* ------------------ TITLE ------------------ */}
      <h1 className="text-3xl md:text-4xl font-bold text-blue-700 text-center border-b-4 border-blue-500 pb-3 mb-8">
        ⚙️ React CRUD Operations with API (Tailwind CSS)
      </h1>

      {/* ------------------ 1. INTRO ------------------ */}
      <section className="bg-white shadow-xl rounded-xl p-6 mb-8">
        <h2 className="text-2xl text-blue-600 font-semibold">1️⃣ Introduction</h2>

        <div className="bg-blue-100 mt-3 p-4 border-l-4 border-blue-500 rounded-lg">
          CRUD = <b>Create ➕ Read 📖 Update ✏️ Delete ❌</b>
        </div>

        <h3 className="text-xl font-semibold mt-4">📦 Common use cases:</h3>

        <ul className="list-disc ml-6 mt-3">
          <li>Managing user data</li>
          <li>Blog post systems</li>
          <li>To-do lists, inventory, admin dashboards</li>
        </ul>
      </section>

      {/* ------------------ 2. HTTP TABLE ------------------ */}
      <section className="bg-white shadow-xl rounded-xl p-6 mb-8">
        <h2 className="text-2xl text-blue-600 font-semibold">
          2️⃣ HTTP Methods Used in CRUD
        </h2>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse mt-4">
            <thead>
              <tr>
                <th className="border p-2 bg-blue-50">Operation</th>
                <th className="border p-2 bg-blue-50">HTTP</th>
                <th className="border p-2 bg-blue-50">Description</th>
                <th className="border p-2 bg-blue-50">Example</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border p-2">Create</td>
                <td className="border p-2">POST</td>
                <td className="border p-2">Add new data</td>
                <td className="border p-2">/api/posts</td>
              </tr>
              <tr>
                <td className="border p-2">Read</td>
                <td className="border p-2">GET</td>
                <td className="border p-2">Retrieve data</td>
                <td className="border p-2">/api/posts</td>
              </tr>
              <tr>
                <td className="border p-2">Update</td>
                <td className="border p-2">PUT</td>
                <td className="border p-2">Modify existing</td>
                <td className="border p-2">/api/posts/:id</td>
              </tr>
              <tr>
                <td className="border p-2">Delete</td>
                <td className="border p-2">DELETE</td>
                <td className="border p-2">Remove data</td>
                <td className="border p-2">/api/posts/:id</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="bg-blue-100 mt-3 p-4 border-l-4 border-blue-500 rounded-lg">
          React uses <b>fetch()</b> or <b>axios()</b> for CRUD API requests.
        </div>
      </section>

      {/* ------------------ 3. CRUD EXAMPLE ------------------ */}
      <section className="bg-white shadow-xl rounded-xl p-6 mb-8">
        <h2 className="text-2xl text-blue-600 font-semibold">
          3️⃣ Basic CRUD Example (JSONPlaceholder API)
        </h2>

        <pre className="bg-[#1e293b] text-gray-100 p-4 rounded-lg overflow-x-auto text-sm">{`// App.jsx
import React, { useEffect, useState } from "react";

function App() {
  const [posts, setPosts] = useState([]);
  const [title, setTitle] = useState("");
  const [editingId, setEditingId] = useState(null);

  // READ
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts?_limit=5")
      .then(res => res.json())
      .then(data => setPosts(data));
  }, []);

  // CREATE
  const addPost = (e) => {
    e.preventDefault();
    fetch("https://jsonplaceholder.typicode.com/posts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title }),
    })
      .then(res => res.json())
      .then(newPost => {
        setPosts([newPost, ...posts]);
        setTitle("");
      });
  };

  // UPDATE
  const updatePost = (id) => {
    fetch(\`https://jsonplaceholder.typicode.com/posts/\${id}\`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title }),
    })
      .then(res => res.json())
      .then(updated => {
        setPosts(posts.map(p => p.id === id ? updated : p));
        setEditingId(null);
        setTitle("");
      });
  };

  // DELETE
  const deletePost = (id) => {
    fetch(\`https://jsonplaceholder.typicode.com/posts/\${id}\`, {
      method: "DELETE",
    })
      .then(() => setPosts(posts.filter(p => p.id !== id)));
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <h1 className="text-3xl text-blue-600 font-bold text-center mb-6">
        React CRUD App ⚡
      </h1>

      <form
        onSubmit={editingId ? () => updatePost(editingId) : addPost}
        className="flex gap-3 justify-center mb-6"
      >
        <input
          className="border p-2 rounded w-1/2"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Enter post title..."
        />
        <button className="bg-blue-500 text-white px-4 rounded">
          {editingId ? "Update" : "Add"}
        </button>
      </form>

      <div className="grid md:grid-cols-2 gap-4">
        {posts.map(post => (
          <div
            key={post.id}
            className="p-4 bg-white shadow rounded flex justify-between items-center"
          >
            <h3 className="font-semibold">{post.title}</h3>

            <div className="flex gap-2">
              <button
                onClick={() => {
                  setEditingId(post.id);
                  setTitle(post.title);
                }}
                className="bg-yellow-400 text-white px-3 py-1 rounded"
              >
                Edit
              </button>

              <button
                onClick={() => deletePost(post.id)}
                className="bg-red-500 text-white px-3 py-1 rounded"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;`}</pre>
      </section>

      {/* ------------------ 4. CRUD SUMMARY ------------------ */}
      <section className="bg-white shadow-xl rounded-xl p-6 mb-8">
        <h2 className="text-2xl text-blue-600 font-semibold">4️⃣ CRUD Summary</h2>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse mt-4">
            <thead>
              <tr>
                <th className="border p-2 bg-blue-50">Action</th>
                <th className="border p-2 bg-blue-50">HTTP</th>
                <th className="border p-2 bg-blue-50">Function</th>
                <th className="border p-2 bg-blue-50">Result</th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td className="border p-2">Read</td>
                <td className="border p-2">GET</td>
                <td className="border p-2">fetch()</td>
                <td className="border p-2">Display posts</td>
              </tr>
              <tr>
                <td className="border p-2">Create</td>
                <td className="border p-2">POST</td>
                <td className="border p-2">addPost()</td>
                <td className="border p-2">Add new post</td>
              </tr>
              <tr>
                <td className="border p-2">Update</td>
                <td className="border p-2">PUT</td>
                <td className="border p-2">updatePost()</td>
                <td className="border p-2">Modify post</td>
              </tr>
              <tr>
                <td className="border p-2">Delete</td>
                <td className="border p-2">DELETE</td>
                <td className="border p-2">deletePost()</td>
                <td className="border p-2">Remove post</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* ------------------ 5. API REF ------------------ */}
      <section className="bg-white shadow-xl rounded-xl p-6 mb-8">
        <h2 className="text-2xl text-blue-600 font-semibold">5️⃣ API Reference</h2>

        <ul className="list-disc ml-6 mt-3">
          <li>GET → https://jsonplaceholder.typicode.com/posts</li>
          <li>POST → https://jsonplaceholder.typicode.com/posts</li>
          <li>PUT → https://jsonplaceholder.typicode.com/posts/:id</li>
          <li>DELETE → https://jsonplaceholder.typicode.com/posts/:id</li>
        </ul>
      </section>

      {/* ------------------ 6. PREVIEW ------------------ */}
      <section className="bg-white shadow-xl rounded-xl p-6 mb-6">
        <h2 className="text-2xl text-blue-600 font-semibold">6️⃣ Output Preview</h2>

        <div className="bg-blue-100 p-4 border-l-4 border-blue-500 rounded-lg">
          🟢 Reads posts  
          ➕ Adds new posts  
          ✏️ Updates existing  
          ❌ Deletes instantly  
          ⚙️ Fully API based CRUD
        </div>
      </section>

      <footer className="text-center text-gray-600 text-sm mt-10">
        🧠 Created by <b>Bhupendra Singh</b> | React CRUD Operations Notes
      </footer>
    </div>
  );
};

export default Crud;
