import React from "react";

const LayoutHeaderFooter = () => {
  return (
    <div className="min-h-screen w-full bg-[#f5f7fa] text-[#1f2937] py-10 px-6">
      <div className="w-full bg-white shadow-lg rounded-none sm:rounded-xl p-10 sm:p-12 border-t-4 border-[#1d4ed8]">

        {/* Title */}
        <h1 className="text-3xl sm:text-4xl font-bold text-center text-[#1d4ed8] mb-8 border-b-2 border-[#3b82f6] pb-2">
          ⚛️ Layout Component with Header and Footer in React Router DOM
        </h1>

        {/* Section 1 */}
        <section className="bg-white p-6 my-6 rounded-xl shadow-md">

          <h2 className="text-2xl font-semibold text-[#2563eb] mb-3">1️⃣ Introduction</h2>

          <div className="bg-[#dbeafe] p-4 border-l-4 border-[#3b82f6] rounded mb-4">
            A <b>Layout Component</b> provides a shared structure across pages —  
            <b>Header</b> on top, <b>Footer</b> at bottom, and page content inside  
            using <code className="bg-gray-200 px-1 rounded">&lt;Outlet /&gt;</code>.
          </div>

          <h3 className="text-xl text-[#1d4ed8] font-semibold mb-3">💡 Concept:</h3>

          <pre className="bg-[#1e293b] text-[#e2e8f0] p-4 rounded-lg overflow-x-auto">{`<Header />
<Outlet />   ← Child route content appears here
<Footer />`}</pre>

          <div className="bg-[#dbeafe] p-4 border-l-4 border-[#3b82f6] rounded mt-4">
            ✅ Avoids repeating Header & Footer in every component.
          </div>

        </section>

        {/* Section 2 */}
        <section className="bg-white p-6 my-6 rounded-xl shadow-md">

          <h2 className="text-2xl font-semibold text-[#2563eb] mb-3">2️⃣ Folder Structure</h2>

          <pre className="bg-[#1e293b] text-[#e2e8f0] p-4 rounded-lg overflow-x-auto">{`src/
├── components/
│   ├── Header.jsx
│   ├── Footer.jsx
│   └── Layout.jsx
├── pages/
│   ├── Home.jsx
│   ├── About.jsx
│   └── Contact.jsx
├── App.jsx
└── main.jsx`}</pre>

        </section>

        {/* Section 3 */}
        <section className="bg-white p-6 my-6 rounded-xl shadow-md">

          <h2 className="text-2xl font-semibold text-[#2563eb] mb-3">3️⃣ Step-by-Step Example</h2>

          {/* Step 1 */}
          <h3 className="text-xl text-[#1d4ed8] font-semibold my-3">Step 1️⃣: Create Header Component</h3>

          <pre className="bg-[#1e293b] text-[#e2e8f0] p-4 rounded-lg overflow-x-auto">
{`// components/Header.jsx
import { Link } from "react-router-dom";

function Header() {
  return (
    <header style={{ background: "#2563eb", color: "white", padding: "15px" }}>
      <h2>🌐 My React App</h2>
      <nav>
        <Link to="/" style={{ color: "white", marginRight: "10px" }}>Home</Link>
        <Link to="/about" style={{ color: "white", marginRight: "10px" }}>About</Link>
        <Link to="/contact" style={{ color: "white" }}>Contact</Link>
      </nav>
    </header>
  );
}
export default Header;`}
          </pre>

          {/* Step 2 */}
          <h3 className="text-xl text-[#1d4ed8] font-semibold mt-6 mb-3">Step 2️⃣: Create Footer Component</h3>

          <pre className="bg-[#1e293b] text-[#e2e8f0] p-4 rounded-lg overflow-x-auto">
{`// components/Footer.jsx
function Footer() {
  return (
    <footer style={{
      background: "#1e3a8a",
      color: "white",
      padding: "15px",
      textAlign: "center"
    }}>
      © 2025 Bhupendra Singh | All Rights Reserved
    </footer>
  );
}
export default Footer;`}
          </pre>

          {/* Step 3 */}
          <h3 className="text-xl text-[#1d4ed8] font-semibold mt-6 mb-3">Step 3️⃣: Create Layout Component</h3>

          <pre className="bg-[#1e293b] text-[#e2e8f0] p-4 rounded-lg overflow-x-auto">
{`// components/Layout.jsx
import { Outlet } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";

function Layout() {
  return (
    <div>
      <Header />
      <main style={{ padding: "20px" }}>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
export default Layout;`}
          </pre>

          {/* Step 4 */}
          <h3 className="text-xl text-[#1d4ed8] font-semibold mt-6 mb-3">Step 4️⃣: Create Pages</h3>

          <pre className="bg-[#1e293b] text-[#e2e8f0] p-4 rounded-lg overflow-x-auto">
{`// pages/Home.jsx
function Home() {
  return <h2>🏠 Welcome to the Home Page</h2>;
}

// pages/About.jsx
function About() {
  return <h2>ℹ️ About Us Page</h2>;
}

// pages/Contact.jsx
function Contact() {
  return <h2>📞 Contact Us Page</h2>;
}`}
          </pre>

          {/* Step 5 */}
          <h3 className="text-xl text-[#1d4ed8] font-semibold mt-6 mb-3">Step 5️⃣: Setup Routes</h3>

          <pre className="bg-[#1e293b] text-[#e2e8f0] p-4 rounded-lg overflow-x-auto">
{`// App.jsx
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="contact" element={<Contact />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
export default App;`}
          </pre>

          <div className="bg-[#dbeafe] p-4 border-l-4 border-[#3b82f6] rounded mt-4">
            ✅ All pages now automatically share Header & Footer!
          </div>

        </section>

        {/* Section 4 */}
        <section className="bg-white p-6 my-6 rounded-xl shadow-md">

          <h2 className="text-2xl font-semibold text-[#2563eb] mb-3">
            4️⃣ Example Output Structure
          </h2>

          <pre className="bg-[#1e293b] text-[#e2e8f0] p-4 rounded-lg">
{`🌐 My React App
-------------------------
Home | About | Contact

🏠 Welcome to the Home Page (Outlet Content)

-------------------------
© 2025 Bhupendra Singh | All Rights Reserved`}
          </pre>

        </section>

        {/* Section 5 */}
        <section className="bg-white p-6 my-6 rounded-xl shadow-md">

          <h2 className="text-2xl font-semibold text-[#2563eb] mb-3">
            5️⃣ Benefits
          </h2>

          <ul className="list-disc ml-6 text-lg space-y-2">
            <li>Shared Header & Footer on all pages.</li>
            <li>No code repetition.</li>
            <li>Clean routing structure.</li>
            <li>Easy to extend with nested layouts.</li>
          </ul>

        </section>

        {/* Section 6 */}
        <section className="bg-white p-6 my-6 rounded-xl shadow-md">

          <h2 className="text-2xl font-semibold text-[#2563eb] mb-3">6️⃣ Summary</h2>

          <ul className="list-disc ml-6 text-lg space-y-2">
            <li>Layout manages shared UI structure.</li>
            <li>Header & Footer defined once.</li>
            <li><b>&lt;Outlet /&gt;</b> renders current route content.</li>
          </ul>

          <div className="bg-[#dbeafe] p-4 border-l-4 border-[#3b82f6] rounded mt-4">
            <b>Formula: </b>
            <code className="bg-gray-200 px-1 rounded">Header + Outlet + Footer = Layout Component</code>
          </div>

        </section>

        {/* Footer */}
        <footer className="text-center text-gray-600 text-sm mt-10">
          🧠 Created by <b>Bhupendra Singh</b> | Layout with Header and Footer Notes
        </footer>

      </div>
    </div>
  );
};

export default LayoutHeaderFooter;
