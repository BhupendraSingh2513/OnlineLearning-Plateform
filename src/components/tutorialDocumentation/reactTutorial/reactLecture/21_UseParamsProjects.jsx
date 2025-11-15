import React from "react";

const UseParamsProjects = () => {
  return (
    <div className="min-h-screen bg-[#f9fafb] text-[#1f2937] py-10 px-6 leading-relaxed">

      {/* MAIN HEADING */}
      <h1 className="text-3xl sm:text-4xl font-bold text-center text-[#1d4ed8] border-b-2 border-blue-400 pb-2 mb-10">
        ⚛️ 4 Mini Projects using useParams() in React Router DOM
      </h1>

      {/* ----------- PROJECT 1 ----------- */}
      <section className="bg-white p-8 sm:p-10 rounded-xl shadow-lg mb-10">
        <h2 className="text-2xl font-semibold text-blue-700 mb-3">
          1️⃣ Dynamic User Profile Page
        </h2>

        <div className="bg-blue-100 p-4 border-l-4 border-blue-500 rounded mb-6">
          👤 Display different user profiles dynamically using <b>useParams()</b>.
        </div>

        {/* Code Block */}
        <pre className="bg-slate-800 text-slate-200 p-4 rounded-lg overflow-x-auto text-sm">
{`// App.jsx
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import UserList from "./UserList";
import UserProfile from "./UserProfile";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<UserList />} />
        <Route path="/user/:id" element={<UserProfile />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

// UserList.jsx
import React from "react";
import { Link } from "react-router-dom";

function UserList() {
  const users = [
    { id: 1, name: "Aadi" },
    { id: 2, name: "Bhupendra" },
    { id: 3, name: "Priya" },
  ];

  return (
    <div>
      <h2>User List</h2>
      <ul>
        {users.map((user) => (
          <li key={user.id}>
            <Link to={\`/user/\${user.id}\`}>{user.name}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default UserList;

// UserProfile.jsx
import React from "react";
import { useParams } from "react-router-dom";

function UserProfile() {
  const { id } = useParams();
  return <h2>User Profile Page — ID: {id}</h2>;
}

export default UserProfile;`}
        </pre>

        <div className="bg-blue-100 p-4 border-l-4 border-blue-500 rounded mt-6">
          ✅ Each user link navigates to unique profiles like <code className="bg-gray-200 px-1 py-0.5 rounded">/user/1</code>.
        </div>
      </section>

      {/* ----------- PROJECT 2 ----------- */}
      <section className="bg-white p-8 sm:p-10 rounded-xl shadow-lg mb-10">
        <h2 className="text-2xl font-semibold text-blue-700 mb-3">
          2️⃣ Blog Article Viewer
        </h2>

        <div className="bg-blue-100 p-4 border-l-4 border-blue-500 rounded mb-6">
          📝 Display blog content based on article <b>slug</b> from the URL.
        </div>

        {/* Code Block */}
        <pre className="bg-slate-800 text-slate-200 p-4 rounded-lg overflow-x-auto text-sm">
{`// App.jsx
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import BlogList from "./BlogList";
import BlogPost from "./BlogPost";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<BlogList />} />
        <Route path="/blog/:slug" element={<BlogPost />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

// BlogList.jsx
import React from "react";
import { Link } from "react-router-dom";

function BlogList() {
  const blogs = [
    { slug: "react-basics", title: "React Basics Guide" },
    { slug: "redux-toolkit", title: "Learn Redux Toolkit" },
    { slug: "router-dom", title: "Routing with React Router DOM" },
  ];

  return (
    <div>
      <h2>Blog Articles</h2>
      {blogs.map((b) => (
        <li key={b.slug}>
          <Link to={\`/blog/\${b.slug}\`}>{b.title}</Link>
        </li>
      ))}
    </div>
  );
}

export default BlogList;

// BlogPost.jsx
import React from "react";
import { useParams } from "react-router-dom";

function BlogPost() {
  const { slug } = useParams();

  return (
    <div>
      <h2>Blog: {slug.replace("-", " ")}</h2>
      <p>This is a detailed post about {slug}.</p>
    </div>
  );
}

export default BlogPost;`}
        </pre>

        <div className="bg-blue-100 p-4 border-l-4 border-blue-500 rounded mt-6">
          ✅ Example: <code className="bg-gray-200 px-1 py-0.5 rounded">/blog/react-basics</code>
        </div>
      </section>

      {/* ----------- PROJECT 3 ----------- */}
      <section className="bg-white p-8 sm:p-10 rounded-xl shadow-lg mb-10">
        <h2 className="text-2xl font-semibold text-blue-700 mb-3">
          3️⃣ E-commerce Product Details
        </h2>

        <div className="bg-blue-100 p-4 border-l-4 border-blue-500 rounded mb-6">
          🛒 Use <b>useParams()</b> to load product info dynamically from an array or API.
        </div>

        {/* Code Block */}
        <pre className="bg-slate-800 text-slate-200 p-4 rounded-lg overflow-x-auto text-sm">
{`// App.jsx
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import ProductList from "./ProductList";
import ProductDetails from "./ProductDetails";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<ProductList />} />
        <Route path="/product/:id" element={<ProductDetails />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

// ProductList.jsx
import React from "react";
import { Link } from "react-router-dom";

function ProductList() {
  const products = [
    { id: 101, name: "Laptop", price: 75000 },
    { id: 102, name: "Phone", price: 35000 },
    { id: 103, name: "Watch", price: 12000 },
  ];

  return (
    <div>
      <h2>Products</h2>
      {products.map((p) => (
        <li key={p.id}>
          <Link to={\`/product/\${p.id}\`}>
            {p.name} - ₹{p.price}
          </Link>
        </li>
      ))}
    </div>
  );
}

export default ProductList;

// ProductDetails.jsx
import React from "react";
import { useParams } from "react-router-dom";

function ProductDetails() {
  const { id } = useParams();
  return <h2>🛍️ Product Details for ID: {id}</h2>;
}

export default ProductDetails;`}
        </pre>

        <div className="bg-blue-100 p-4 border-l-4 border-blue-500 rounded mt-6">
          ✅ Example: <code className="bg-gray-200 px-1 py-0.5 rounded">/product/101</code>
        </div>
      </section>

      {/* ----------- PROJECT 4 ----------- */}
      <section className="bg-white p-8 sm:p-10 rounded-xl shadow-lg mb-10">
        <h2 className="text-2xl font-semibold text-blue-700 mb-3">
          4️⃣ Course Details with Multiple Params
        </h2>

        <div className="bg-blue-100 p-4 border-l-4 border-blue-500 rounded mb-6">
          🎓 Fetch multiple parameters from the URL using <b>useParams()</b>.
        </div>

        {/* Code Block */}
        <pre className="bg-slate-800 text-slate-200 p-4 rounded-lg overflow-x-auto text-sm">
{`// App.jsx
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Courses from "./Courses";
import CourseDetails from "./CourseDetails";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Courses />} />
        <Route path="/course/:id/:title" element={<CourseDetails />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

// Courses.jsx
import React from "react";
import { Link } from "react-router-dom";

function Courses() {
  const courses = [
    { id: 1, title: "React" },
    { id: 2, title: "Redux" },
    { id: 3, title: "NodeJS" },
  ];

  return (
    <div>
      <h2>Available Courses</h2>
      <ul>
        {courses.map((c) => (
          <li key={c.id}>
            <Link to={\`/course/\${c.id}/\${c.title}\`}>
              {c.title} Course
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Courses;

// CourseDetails.jsx
import React from "react";
import { useParams } from "react-router-dom";

function CourseDetails() {
  const { id, title } = useParams();

  return (
    <div>
      <h2>Course Details</h2>
      <p>Course ID: {id}</p>
      <p>Course Title: {title}</p>
    </div>
  );
}

export default CourseDetails;`}
        </pre>

        <div className="bg-blue-100 p-4 border-l-4 border-blue-500 rounded mt-6">
          ✅ Example: <code className="bg-gray-200 px-1 py-0.5 rounded">/course/2/Redux</code>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="text-center text-gray-600 text-sm mt-10">
        🧠 Created by <b>Bhupendra Singh</b> | 4 Mini Projects using useParams()
      </footer>

    </div>
  );
};

export default UseParamsProjects;
