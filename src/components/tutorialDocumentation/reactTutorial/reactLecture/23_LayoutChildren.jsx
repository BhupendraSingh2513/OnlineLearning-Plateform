import React from "react";

const LayoutChildren = () => {
  return (
    <div className="min-h-screen w-full bg-[#f5f7fa] text-[#1f2937] py-10 px-6">
      <div className="w-full bg-white shadow-lg rounded-none sm:rounded-xl p-10 sm:p-12 border-t-4 border-[#1d4ed8]">

        {/* Title */}
        <h1 className="text-3xl sm:text-4xl font-bold text-center text-[#1d4ed8] mb-8 border-b-2 border-[#3b82f6] pb-2">
          ⚛️ Layout Component with Children Props in React
        </h1>

        {/* Section 1 */}
        <section className="bg-white p-6 my-6 rounded-xl shadow-md">
          <h2 className="text-2xl font-semibold text-[#2563eb] mb-3">1️⃣ Introduction</h2>

          <div className="bg-[#dbeafe] p-4 border-l-4 border-[#3b82f6] rounded mb-4">
            Every React component automatically receives a special prop called <b>children</b>.  
            It represents whatever content you place between the opening and closing tags.
          </div>

          <h3 className="text-xl font-semibold text-[#1d4ed8] mb-2">💡 Example:</h3>

          <pre className="bg-[#1e293b] text-[#e2e8f0] p-4 rounded-lg overflow-x-auto">{`<Layout>
  <h2>Welcome Home</h2>
</Layout>`}</pre>

          <p className="mt-3 text-lg">
            Here, the <b>Layout</b> component receives the{" "}
            <code className="bg-gray-200 px-1 rounded">{"<h2>Welcome Home</h2>"}</code>  
            element as its <b>children</b>.
          </p>
        </section>

        {/* Section 2 */}
        <section className="bg-white p-6 my-6 rounded-xl shadow-md">
          <h2 className="text-2xl font-semibold text-[#2563eb] mb-3">2️⃣ Why Use Children Props?</h2>

          <ul className="list-disc ml-6 text-lg space-y-2">
            <li>To create reusable wrapper components (Layout, Modal, Card).</li>
            <li>To prevent repeating layout code.</li>
            <li>To insert dynamic content into fixed UI structures.</li>
          </ul>
        </section>

        {/* Section 3 */}
        <section className="bg-white p-6 my-6 rounded-xl shadow-md">
          <h2 className="text-2xl font-semibold text-[#2563eb] mb-4">3️⃣ Layout with Header, Footer & Children</h2>

          <h3 className="text-xl text-[#1d4ed8] font-semibold mb-2">📁 Folder Structure:</h3>
          <pre className="bg-[#1e293b] text-[#e2e8f0] p-4 rounded-lg overflow-x-auto">{`src/
├── components/
│   ├── Layout.jsx
│   ├── Header.jsx
│   └── Footer.jsx
├── pages/
│   ├── Home.jsx
│   ├── About.jsx
│   └── Contact.jsx
└── App.jsx`}</pre>

          <h3 className="text-xl text-[#1d4ed8] font-semibold mt-5 mb-2">🧱 Step 1: Create Header and Footer</h3>

          <pre className="bg-[#1e293b] text-[#e2e8f0] p-4 rounded-lg overflow-x-auto">
{`// components/Header.jsx
function Header() {
  return (
    <header style={{ background: "#2563eb", color: "white", padding: "15px" }}>
      <h2>🌐 My Website</h2>
    </header>
  );
}
export default Header;

// components/Footer.jsx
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

          <h3 className="text-xl text-[#1d4ed8] font-semibold mt-5 mb-2">
            🧩 Step 2: Create Layout Component (with children)
          </h3>

          <pre className="bg-[#1e293b] text-[#e2e8f0] p-4 rounded-lg overflow-x-auto">
{`// components/Layout.jsx
import Header from "./Header";
import Footer from "./Footer";

function Layout({ children }) {
  return (
    <div>
      <Header />
      <main style={{ padding: "20px" }}>
        {children} {/* Dynamic content */}
      </main>
      <Footer />
    </div>
  );
}

export default Layout;`}
          </pre>

          <div className="bg-[#dbeafe] p-4 border-l-4 border-[#3b82f6] rounded mt-4">
            <b>{`{children}`}</b> represents whatever is placed inside the  
            <code className="bg-gray-200 px-1 rounded">{`<Layout></Layout>`}</code> tags.
          </div>

          <h3 className="text-xl text-[#1d4ed8] font-semibold mt-5 mb-2">🧭 Step 3: Create Pages</h3>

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
  return <h2>📞 Contact Page</h2>;
}`}
          </pre>

          <h3 className="text-xl text-[#1d4ed8] font-semibold mt-5 mb-2">
            🧭 Step 4: Use Layout in App.jsx
          </h3>

          <pre className="bg-[#1e293b] text-[#e2e8f0] p-4 rounded-lg overflow-x-auto">
{`// App.jsx
import Layout from "./components/Layout";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";

function App() {
  return (
    <>
      <Layout>
        <Home />
        <About />
        <Contact />
      </Layout>
    </>
  );
}

export default App;`}
          </pre>
        </section>

        {/* Section 4 */}
        <section className="bg-white p-6 my-6 rounded-xl shadow-md">
          <h2 className="text-2xl font-semibold text-[#2563eb] mb-3">4️⃣ Example Output</h2>

          <pre className="bg-[#1e293b] text-[#e2e8f0] p-4 rounded-lg">
{`🌐 My Website
-------------------------------
🏠 Welcome to the Home Page
ℹ️ About Us Page
📞 Contact Page
-------------------------------
© 2025 Bhupendra Singh | All Rights Reserved`}
          </pre>
        </section>

        {/* Section 5 */}
        <section className="bg-white p-6 my-6 rounded-xl shadow-md">
          <h2 className="text-2xl font-semibold text-[#2563eb] mb-3">
            5️⃣ Difference Between children & Outlet
          </h2>

          <div className="overflow-x-auto">
            <table className="w-full border border-gray-300 text-left">
              <thead>
                <tr className="bg-[#eff6ff]">
                  <th className="border px-3 py-2">Feature</th>
                  <th className="border px-3 py-2">children</th>
                  <th className="border px-3 py-2">Outlet</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border px-3 py-2">Definition</td>
                  <td className="border px-3 py-2">Holds nested elements.</td>
                  <td className="border px-3 py-2">Renders nested routes.</td>
                </tr>
                <tr>
                  <td className="border px-3 py-2">Usage</td>
                  <td className="border px-3 py-2">Normal components</td>
                  <td className="border px-3 py-2">React Router</td>
                </tr>
                <tr>
                  <td className="border px-3 py-2">Example</td>
                  <td className="border px-3 py-2">&lt;Layout&gt;&lt;Home /&gt;&lt;/Layout&gt;</td>
                  <td className="border px-3 py-2">{`<Route path="/" element={<Layout />}>
  <Route index element={<Home />} />
</Route>`}</td>
                </tr>
                <tr>
                  <td className="border px-3 py-2">Rendering</td>
                  <td className="border px-3 py-2">Uses props.children</td>
                  <td className="border px-3 py-2">Uses routing match</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="bg-[#dbeafe] p-4 border-l-4 border-[#3b82f6] rounded mt-4">
            <b>children → manual nesting</b>  
            <br />
            <b>Outlet → routing-based automatic nesting</b>
          </div>
        </section>

        {/* Section 6 */}
        <section className="bg-white p-6 my-6 rounded-xl shadow-md">
          <h2 className="text-2xl font-semibold text-[#2563eb] mb-3">6️⃣ Use Cases of children Props</h2>

          <ul className="list-disc ml-6 text-lg space-y-2">
            <li>Layout wrappers (Header / Footer / Main)</li>
            <li>Cards and Modals</li>
            <li>Reusable UI wrappers</li>
            <li>Creating page layouts without routing</li>
          </ul>
        </section>

        {/* Footer */}
        <footer className="text-center text-gray-600 text-sm mt-10">
          🧠 Created by <b>Bhupendra Singh</b> | Layout Component with Children Props Notes
        </footer>

      </div>
    </div>
  );
};

export default LayoutChildren;
