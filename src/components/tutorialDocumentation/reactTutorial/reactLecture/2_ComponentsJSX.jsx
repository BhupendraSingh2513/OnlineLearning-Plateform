import React from "react";

const ComponentsJSX = () => {
  return (
    <div className="min-h-screen w-full bg-[#f5f7fa] text-[#1f2937] py-10 px-6 leading-relaxed">

      {/* Main Heading */}
      <h1 className="text-3xl sm:text-4xl font-bold text-center text-[#1d4ed8] border-b-2 border-blue-400 pb-2 mb-8">
        React Components and JSX Notes
      </h1>

      {/* Section 1 */}
      <section className="bg-white p-8 sm:p-10 my-8 rounded-xl shadow-lg">

        <h2 className="text-2xl font-semibold text-blue-700 mb-3">
          1️⃣ Introduction to Components
        </h2>

        <div className="bg-blue-100 p-4 border-l-4 border-blue-500 rounded mb-6">
          React application is a <b>tree of components with "App component" as a root</b>.
          Components are the <b>building blocks</b> of a React application.
          Each component represents a <b>part of the UI</b> (e.g., Header, Footer, Card, Button).
        </div>

        <h3 className="text-xl font-semibold text-blue-700 mb-3">✨ Types of Components</h3>

        <table className="w-full border-collapse my-4">
          <thead>
            <tr className="bg-blue-50">
              <th className="border border-gray-300 p-2">Type</th>
              <th className="border border-gray-300 p-2">Description</th>
              <th className="border border-gray-300 p-2">Example</th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td className="border border-gray-300 p-2 font-semibold">Functional Components (Modern)</td>
              <td className="border border-gray-300 p-2">Written as JavaScript functions using hooks.</td>
              <td className="border border-gray-300 p-2">
                <code className="bg-gray-100 px-1.5 py-0.5 rounded">function Header() &#123;...&#125;</code>
              </td>
            </tr>

            <tr>
              <td className="border border-gray-300 p-2 font-semibold">Class Components (Old)</td>
              <td className="border border-gray-300 p-2">Written using ES6 classes.</td>
              <td className="border border-gray-300 p-2">
                <code className="bg-gray-100 px-1.5 py-0.5 rounded">class Header extends React.Component &#123;...&#125;</code>
              </td>
            </tr>
          </tbody>
        </table>

        <h3 className="text-xl font-semibold text-blue-700 mb-3">🧩 Component Syntax</h3>

        <pre className="bg-slate-800 text-slate-200 p-4 rounded-lg overflow-x-auto mb-4">
{`import React from "react";            
const Component_name = () => {       
  return (                            
    <>                                
      // Block of code
    </>
  );
};`}
        </pre>

        <ul className="list-disc ml-6 text-lg">
          <li>
            <b>Fragmentation:</b> Components must return one parent element. Use fragments to avoid extra divs.
          </li>
        </ul>

      </section>

      {/* Section 2 */}
      <section className="bg-white p-8 sm:p-10 my-8 rounded-xl shadow-lg">

        <h2 className="text-2xl font-semibold text-blue-700 mb-3">
          2️⃣ Rules for Creating Components
        </h2>

        <div className="bg-blue-100 p-4 border-l-4 border-blue-500 rounded mb-6">
          To write valid and efficient React components, follow these key rules:
        </div>

        <ul className="list-disc ml-6 space-y-2 text-lg">
          <li>Component names must start with a <b>Capital letter</b>.</li>
          <li>Always return a <b>single parent element</b>.</li>
          <li>Each component should be placed in its own file.</li>
          <li>Use <b>PascalCase</b> for component names.</li>
          <li>Component files: <code className="bg-gray-100 px-1.5 py-0.5 rounded">.jsx</code> or <code className="bg-gray-100 px-1.5 py-0.5 rounded">.js</code>.</li>
          <li>Always export your component.</li>
          <li>Import <b>React</b> when using JSX.</li>
          <li>Return JSX inside parentheses.</li>
          <li>Keep components small and focused.</li>
          <li>Use Props & State for dynamic data.</li>
        </ul>

        <h3 className="text-xl font-semibold text-blue-700 my-4">💡 Correct Example</h3>

        <pre className="bg-slate-800 text-slate-200 p-4 rounded-lg overflow-x-auto">
{`import React from "react";

function Greeting() {
  return (
    <>
      <h2>Hello React!</h2>
      <p>Welcome to component-based development.</p>
    </>
  );
}

export default Greeting;`}
        </pre>

        <h3 className="text-xl font-semibold text-blue-700 my-4">⚠️ Incorrect Example</h3>

        <pre className="bg-slate-800 text-slate-200 p-4 rounded-lg overflow-x-auto">
{`// Wrong naming, multiple roots
function greeting() {
  return (
    <h2>Hi</h2>
    <p>This will cause error</p>
  );
}`}
        </pre>

      </section>

      {/* Section 3 */}
      <section className="bg-white p-8 sm:p-10 my-8 rounded-xl shadow-lg">

        <h2 className="text-2xl font-semibold text-blue-700 mb-3">3️⃣ What is JSX?</h2>

        <div className="bg-blue-100 p-4 border-l-4 border-blue-500 rounded mb-6">
          <b>JSX (JavaScript XML)</b> allows writing HTML-like syntax inside JavaScript.
        </div>

        <h3 className="text-xl font-semibold text-blue-700 mb-3">💡 JSX Example:</h3>

        <pre className="bg-slate-800 text-slate-200 p-4 rounded-lg overflow-x-auto">
{`function Greeting() {
  const name = "Bhupendra";
  return (
    <h2>Hello, {name}!</h2>
  );
}`}
        </pre>

        <p className="text-lg font-semibold mt-4">JSX Rules:</p>

        <ul className="list-disc ml-6 text-lg">
          <li>Return only <b>one root element</b>.</li>
          <li>Use <code className="bg-gray-100 px-1.5 py-0.5 rounded">className</code> instead of <code>class</code>.</li>
          <li>JS expressions are inside <code className="bg-gray-100 px-1.5 py-0.5 rounded">&#123; &#125;</code>.</li>
          <li>All tags must be properly closed.</li>
        </ul>

      </section>

      {/* Section 4 */}
      <section className="bg-white p-8 sm:p-10 my-8 rounded-xl shadow-lg">

        <h2 className="text-2xl font-semibold text-blue-700 mb-3">
          4️⃣ Creating Header Component
        </h2>

        <pre className="bg-slate-800 text-slate-200 p-4 rounded-lg overflow-x-auto">
{`import React from 'react';

function Header() {
  return (
    <header style={{backgroundColor: '#2563eb', color: 'white', padding: '10px'}}>
      <h1>My React Website</h1>
      <nav>
        <a href="#" style={{color:'white', marginRight:'10px'}}>Home</a>
        <a href="#" style={{color:'white'}}>About</a>
      </nav>
    </header>
  );
}

export default Header;`}
        </pre>

      </section>

      {/* Section 5 */}
      <section className="bg-white p-8 sm:p-10 my-8 rounded-xl shadow-lg">

        <h2 className="text-2xl font-semibold text-blue-700 mb-3">
          5️⃣ Creating Footer Component
        </h2>

        <pre className="bg-slate-800 text-slate-200 p-4 rounded-lg overflow-x-auto">
{`import React from 'react';

function Footer() {
  return (
    <footer style={{backgroundColor:'#1e293b', color:'white', textAlign:'center', padding:'10px'}}>
      <p>© 2025 My React App | Designed by Bhupendra Singh</p>
    </footer>
  );
}

export default Footer;`}
        </pre>

      </section>

      {/* Section 6 */}
      <section className="bg-white p-8 sm:p-10 my-8 rounded-xl shadow-lg">

        <h2 className="text-2xl font-semibold text-blue-700 mb-3">
          6️⃣ Creating Card Component
        </h2>

        <pre className="bg-slate-800 text-slate-200 p-4 rounded-lg overflow-x-auto">
{`import React from 'react';

function Card(props) {
  return (
    <div style={{
      border: '1px solid #d1d5db',
      borderRadius: '10px',
      width: '250px',
      margin: '10px',
      padding: '15px',
      boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
    }}>
      <img src={props.image} alt="Card" style={{width:'100%', borderRadius:'10px'}} />
      <h3>{props.title}</h3>
      <p>{props.description}</p>
      <button style={{backgroundColor:'#2563eb', color:'white', border:'none', padding:'8px 12px', borderRadius:'5px'}}>
        Learn More
      </button>
    </div>
  );
}

export default Card;`}
        </pre>

      </section>

      {/* Footer */}
      <footer className="text-center text-gray-600 text-sm mt-12">
        <p>
          🧠 Created by <b>Bhupendra Singh</b> | React Components and JSX Notes
        </p>
      </footer>

    </div>
  );
};

export default ComponentsJSX;
