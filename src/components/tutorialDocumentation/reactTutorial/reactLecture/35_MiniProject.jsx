import React from "react";

const BlogApp = () => {
  return (
    <div className="w-full p-5 md:p-7 bg-[#f9fafb] text-gray-800 leading-7">

      {/* TITLE */}
      <h1 className="text-3xl md:text-4xl font-bold text-blue-700 text-center border-b-4 border-blue-500 pb-3 mb-8">
        📰 React Mini Project — Blog App (Theme + Router + Tailwind)
      </h1>

      {/* ------------------ 1. OVERVIEW ------------------ */}
      <section className="bg-white shadow-xl rounded-xl p-6 mb-8">
        <h2 className="text-2xl text-blue-600 font-semibold">1️⃣ Overview</h2>

        <div className="bg-blue-100 mt-3 p-4 border-l-4 border-blue-500 rounded-lg">
          Build a simple <b>Blog App</b> using <b>React Router DOM</b>, <b>Tailwind CSS</b> and
          <b> Theme Context</b> for Dark/Light mode.
        </div>

        <ul className="list-disc ml-6 mt-3">
          <li>🧩 Pages: Home, Blog Details, About</li>
          <li>🌓 Dark / Light theme switch</li>
          <li>🧭 Using React Router DOM</li>
          <li>🎨 Styled with Tailwind</li>
        </ul>
      </section>

      {/* ------------------ 2. FOLDER STRUCTURE ------------------ */}
      <section className="bg-white shadow-xl rounded-xl p-6 mb-8">
        <h2 className="text-2xl text-blue-600 font-semibold">2️⃣ Folder Structure</h2>

        <pre className="bg-[#1e293b] text-gray-100 p-4 rounded-lg overflow-x-auto">{`src/
├── components/
│   ├── Navbar.jsx
│   └── Footer.jsx
├── context/
│   └── ThemeContext.jsx
├── pages/
│   ├── Home.jsx
│   ├── Blog.jsx
│   └── About.jsx
├── App.jsx
├── main.jsx
└── index.css`}</pre>
      </section>

      {/* ------------------ 3. INSTALL ------------------ */}
      <section className="bg-white shadow-xl rounded-xl p-6 mb-8">
        <h2 className="text-2xl text-blue-600 font-semibold">3️⃣ Install Dependencies</h2>

        <pre className="bg-[#1e293b] text-gray-100 p-4 rounded-lg overflow-x-auto">{`npm install react-router-dom
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p`}</pre>

        <div className="bg-blue-100 p-4 border-l-4 border-blue-500 rounded-lg mt-3">
          ✅ Configure Tailwind + Router before making components.
        </div>
      </section>

      {/* ------------------ 4. THEME CONTEXT ------------------ */}
      <section className="bg-white shadow-xl rounded-xl p-6 mb-8">
        <h2 className="text-2xl text-blue-600 font-semibold">
          4️⃣ Theme Context (Dark / Light Mode)
        </h2>

        <pre className="bg-[#1e293b] text-gray-100 p-4 rounded-lg overflow-x-auto">{`// context/ThemeContext.jsx
import React, { createContext, useState, useContext } from "react";

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [darkMode, setDarkMode] = useState(false);
  const toggleTheme = () => setDarkMode(prev => !prev);

  return (
    <ThemeContext.Provider value={{ darkMode, toggleTheme }}>
      <div className={darkMode 
          ? "bg-gray-900 text-white min-h-screen" 
          : "bg-white text-black min-h-screen"}>
        {children}
      </div>
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);`}</pre>
      </section>

      {/* ------------------ 5. NAVBAR ------------------ */}
      <section className="bg-white shadow-xl rounded-xl p-6 mb-8">
        <h2 className="text-2xl text-blue-600 font-semibold">5️⃣ Navbar Component</h2>

        <pre className="bg-[#1e293b] text-gray-100 p-4 rounded-lg overflow-x-auto">{`// components/Navbar.jsx
import React from "react";
import { Link } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";

function Navbar() {
  const { toggleTheme, darkMode } = useTheme();

  return (
    <nav className="flex justify-between items-center p-4 shadow-md bg-blue-500 text-white">
      <h1 className="text-2xl font-bold">MyBlog</h1>

      <div className="flex gap-4">
        <Link to="/" className="hover:text-yellow-300">Home</Link>
        <Link to="/about" className="hover:text-yellow-300">About</Link>
      </div>

      <button 
        onClick={toggleTheme}
        className="bg-white text-blue-600 px-3 py-1 rounded-lg hover:bg-yellow-200 transition">
        {darkMode ? "Light ☀️" : "Dark 🌙"}
      </button>
    </nav>
  );
}

export default Navbar;`}</pre>
      </section>

      {/* ------------------ 6. HOME PAGE ------------------ */}
      <section className="bg-white shadow-xl rounded-xl p-6 mb-8">
        <h2 className="text-2xl text-blue-600 font-semibold">6️⃣ Home Page</h2>

        <pre className="bg-[#1e293b] text-gray-100 p-4 rounded-lg overflow-x-auto">{`// pages/Home.jsx
import React from "react";
import { useNavigate } from "react-router-dom";

const blogs = [
  { id: 1, title: "React Hooks Deep Dive", author: "Bhupendra Singh" },
  { id: 2, title: "Mastering Tailwind CSS", author: "Aadi Dev" },
  { id: 3, title: "React Router Simplified", author: "Frontend Pro" },
];

function Home() {
  const navigate = useNavigate();

  return (
    <div className="p-6">
      <h2 className="text-3xl font-bold mb-6">📝 Blog Posts</h2>
      <div className="grid md:grid-cols-2 gap-6">
        {blogs.map(blog => (
          <div 
            key={blog.id}
            onClick={() => navigate(\`/blog/\${blog.id}\`)}
            className="p-4 border rounded-lg shadow hover:shadow-lg transition bg-gray-50 cursor-pointer">
            
            <h3 className="text-xl font-semibold">{blog.title}</h3>
            <p className="text-gray-600">By {blog.author}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;`}</pre>
      </section>

      {/* ------------------ 7. BLOG DETAILS ------------------ */}
      <section className="bg-white shadow-xl rounded-xl p-6 mb-8">
        <h2 className="text-2xl text-blue-600 font-semibold">
          7️⃣ Blog Details Page (useParams)
        </h2>

        <pre className="bg-[#1e293b] text-gray-100 p-4 rounded-lg overflow-x-auto">{`// pages/Blog.jsx
import React from "react";
import { useParams, Link } from "react-router-dom";

const blogData = {
  1: { title: "React Hooks Deep Dive", content: "Hooks simplify React logic..." },
  2: { title: "Mastering Tailwind CSS", content: "Tailwind is utility-first..." },
  3: { title: "React Router Simplified", content: "Easy page navigation..." },
};

function Blog() {
  const { id } = useParams();
  const blog = blogData[id];

  if (!blog) return <p className="p-4 text-red-500">Blog not found 😕</p>;

  return (
    <div className="p-6">
      <h2 className="text-3xl font-bold mb-2">{blog.title}</h2>
      <p className="text-gray-700">{blog.content}</p>

      <Link to="/" className="inline-block mt-4 text-blue-500 hover:underline">
        ⬅ Back to Home
      </Link>
    </div>
  );
}

export default Blog;`}</pre>
      </section>

      {/* ------------------ 8. ABOUT PAGE ------------------ */}
      <section className="bg-white shadow-xl rounded-xl p-6 mb-8">
        <h2 className="text-2xl text-blue-600 font-semibold">8️⃣ About Page</h2>

        <pre className="bg-[#1e293b] text-gray-100 p-4 rounded-lg overflow-x-auto">{`// pages/About.jsx
import React from "react";

function About() {
  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-3">About This Blog</h2>
      <p className="text-gray-700 leading-relaxed">
        This mini blog app is built using React, Tailwind CSS, React Router DOM,
        and Context API for global theme management.
      </p>
    </div>
  );
}

export default About;`}</pre>
      </section>

      {/* ------------------ 9. APP + ROUTER ------------------ */}
      <section className="bg-white shadow-xl rounded-xl p-6 mb-8">
        <h2 className="text-2xl text-blue-600 font-semibold">9️⃣ App & Routes Setup</h2>

        <pre className="bg-[#1e293b] text-gray-100 p-4 rounded-lg overflow-x-auto">{`// App.jsx
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "./context/ThemeContext";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Blog from "./pages/Blog";
import About from "./pages/About";

function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <Navbar />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/blog/:id" element={<Blog />} />
          <Route path="/about" element={<About />} />
        </Routes>

      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;`}</pre>
      </section>

      {/* ------------------ OUTPUT ------------------ */}
      <section className="bg-white shadow-xl rounded-xl p-6 mb-6">
        <h2 className="text-2xl text-blue-600 font-semibold">🔟 Output Preview</h2>

        <div className="bg-blue-100 p-4 border-l-4 border-blue-500 rounded-lg">
          🖥️ Pages:
          <ul className="list-disc ml-6 mt-2">
            <li>Home → List all blogs</li>
            <li>Blog/:id → Detailed post page</li>
            <li>About → Info page</li>
          </ul>
          🌙 Theme toggle switches between Dark / Light modes.
        </div>
      </section>

      <footer className="text-center text-gray-600 text-sm mt-10">
        🧠 Created by <b>Bhupendra Singh</b> | Blog App Notes (Theme + Router + Tailwind)
      </footer>

    </div>
  );
};

export default BlogApp;
