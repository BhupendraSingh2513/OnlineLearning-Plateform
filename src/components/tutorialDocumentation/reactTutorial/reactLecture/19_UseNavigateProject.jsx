import React from "react";

const UseNavigateProjects = () => {
  return (
    <div className="bg-gray-100 p-6 md:p-10 text-gray-800 leading-7">
      <h1 className="text-3xl font-bold text-blue-700 text-center border-b-2 border-blue-400 pb-2">
        ⚛️ 4 Mini Projects using useNavigate() in React Router DOM
      </h1>

      {/* ---------------- PROJECT 1 ---------------- */}
      <section className="bg-white p-6 rounded-xl shadow-md mt-6">
        <h2 className="text-2xl font-bold text-blue-600">🧭 1️⃣ Basic Page Navigation</h2>

        <div className="note-box bg-blue-100 border-l-4 border-blue-500 p-4 my-4 rounded">
          Simple navigation between two pages using <b>useNavigate()</b>.
        </div>

        <pre className="bg-slate-800 text-gray-200 p-4 rounded-lg overflow-x-auto">
{`// App.jsx
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./Home";
import About from "./About";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

// Home.jsx
import React from "react";
import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();
  return (
    <div>
      <h2>Home Page</h2>
      <button onClick={() => navigate("/about")}>Go to About</button>
    </div>
  );
}

export default Home;

// About.jsx
import React from "react";
function About() {
  return <h2>About Page</h2>;
}
export default About;`}
        </pre>

        <div className="note-box bg-blue-100 border-l-4 border-blue-500 p-4 my-4 rounded">
          ✅ Clicking “Go to About” navigates programmatically to <code>/about</code>.
        </div>
      </section>

      {/* ---------------- PROJECT 2 ---------------- */}
      <section className="bg-white p-6 rounded-xl shadow-md mt-6">
        <h2 className="text-2xl font-bold text-blue-600">
          🔐 2️⃣ Login Redirect App
        </h2>

        <div className="note-box bg-blue-100 border-l-4 border-blue-500 p-4 my-4 rounded">
          Redirect users to <b>Dashboard</b> after successful login.
        </div>

        <pre className="bg-slate-800 text-gray-200 p-4 rounded-lg overflow-x-auto">
{`// App.jsx
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./Login";
import Dashboard from "./Dashboard";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

// Login.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const [user, setUser] = useState("");
  const navigate = useNavigate();

  const handleLogin = () => {
    if (user.trim() !== "") {
      navigate("/dashboard");
    } else {
      alert("Please enter username");
    }
  };

  return (
    <div>
      <h2>Login Page</h2>
      <input
        type="text"
        placeholder="Enter username"
        value={user}
        onChange={(e) => setUser(e.target.value)}
      />
      <button onClick={handleLogin}>Login</button>
    </div>
  );
}

export default Login;

// Dashboard.jsx
function Dashboard() {
  return <h2>Welcome to your Dashboard 🎉</h2>;
}

export default Dashboard;`}
        </pre>

        <div className="note-box bg-blue-100 border-l-4 border-blue-500 p-4 my-4 rounded">
          ✅ User automatically goes to dashboard after login.
        </div>
      </section>

      {/* ---------------- PROJECT 3 ---------------- */}
      <section className="bg-white p-6 rounded-xl shadow-md mt-6">
        <h2 className="text-2xl font-bold text-blue-600">
          📝 3️⃣ Form Submission Navigation
        </h2>

        <div className="note-box bg-blue-100 border-l-4 border-blue-500 p-4 my-4 rounded">
          Navigate to success page after submitting a form.
        </div>

        <pre className="bg-slate-800 text-gray-200 p-4 rounded-lg overflow-x-auto">
{`// App.jsx
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import FormPage from "./FormPage";
import SuccessPage from "./SuccessPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<FormPage />} />
        <Route path="/success" element={<SuccessPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

// FormPage.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function FormPage() {
  const [name, setName] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (name.trim()) navigate("/success");
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Registration Form</h2>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Enter name"
      />
      <button type="submit">Submit</button>
    </form>
  );
}

export default FormPage;

// SuccessPage.jsx
function SuccessPage() {
  return <h2>🎉 Form Submitted Successfully!</h2>;
}

export default SuccessPage;`}
        </pre>

        <div className="note-box bg-blue-100 border-l-4 border-blue-500 p-4 my-4 rounded">
          ✅ When form submits, it redirects to a success page.
        </div>
      </section>

      {/* ---------------- PROJECT 4 ---------------- */}
      <section className="bg-white p-6 rounded-xl shadow-md mt-6">
        <h2 className="text-2xl font-bold text-blue-600">
          📦 4️⃣ Dynamic Product Navigation
        </h2>

        <div className="note-box bg-blue-100 border-l-4 border-blue-500 p-4 my-4 rounded">
          Navigate dynamically using <b>useNavigate()</b> + <b>useParams()</b>.
        </div>

        <pre className="bg-slate-800 text-gray-200 p-4 rounded-lg overflow-x-auto">
{`// App.jsx
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Products from "./Products";
import ProductDetails from "./ProductDetails";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Products />} />
        <Route path="/product/:id" element={<ProductDetails />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

// Products.jsx
import React from "react";
import { useNavigate } from "react-router-dom";

function Products() {
  const navigate = useNavigate();

  const productList = [
    { id: 1, name: "Laptop" },
    { id: 2, name: "Phone" },
    { id: 3, name: "Headphones" }
  ];

  return (
    <div>
      <h2>Product List</h2>
      <ul>
        {productList.map((p) => (
          <li key={p.id}>
            {p.name}
            <button onClick={() => navigate(\`/product/\${p.id}\`)}>View</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Products;

// ProductDetails.jsx
import React from "react";
import { useParams } from "react-router-dom";

function ProductDetails() {
  const { id } = useParams();
  return <h2>Product Details for ID: {id}</h2>;
}

export default ProductDetails;`}
        </pre>

        <div className="note-box bg-blue-100 border-l-4 border-blue-500 p-4 my-4 rounded">
          ✅ Each product has a separate dynamic page.
        </div>
      </section>

      <footer className="text-center mt-10 text-gray-600">
        🧠 Created by <b>Bhupendra Singh</b>
      </footer>
    </div>
  );
};

export default UseNavigateProjects;
