import React from "react";

const Hooks = () => {
  return (
    <div className="min-h-screen bg-[#f5f6fa] text-[#2f3640] py-10 px-6 leading-relaxed">

      {/* MAIN HEADING */}
      <h1 className="text-3xl sm:text-4xl font-bold text-center text-[#273c75] border-b-4 border-[#40739e] pb-2 mb-10">
        React Hooks – Introduction, Syntax & Use
      </h1>

      {/* INTRODUCTION */}
      <section className="bg-white p-8 sm:p-10 rounded-xl shadow-lg mb-8">

        <h2 className="text-2xl font-semibold text-[#192a56] mb-3">📘 Introduction:</h2>

        <p className="text-lg mb-3">
          <b>Hooks</b> are special functions introduced in <b>React 16.8</b> that
          allow you to use <b>state</b> and other React features inside functional
          components — without needing class components.
        </p>

        <p className="text-lg">
          They simplify the code and make it easier to reuse logic and manage
          component behavior.
        </p>
      </section>

      {/* WHY HOOKS */}
      <section className="bg-white p-8 sm:p-10 rounded-xl shadow-lg mb-8">

        <h2 className="text-2xl font-semibold text-[#192a56] mb-3">💡 Why Hooks?</h2>

        <ul className="list-disc ml-6 text-lg space-y-2">
          <li>Allow <b>stateful logic</b> in functional components.</li>
          <li>Remove complexities of class components (no need for <code className="bg-gray-100 px-1.5 py-0.5 rounded">this</code>).</li>
          <li>Make code cleaner and easier to understand.</li>
          <li>
            Provide lifecycle features using hooks like{" "}
            <code className="bg-gray-100 px-1.5 py-0.5 rounded">useEffect</code>.
          </li>
        </ul>

      </section>

      {/* COMMON HOOKS */}
      <section className="bg-white p-8 sm:p-10 rounded-xl shadow-lg mb-8">
        <h2 className="text-2xl font-semibold text-[#192a56] mb-3">⚙️ Commonly Used Hooks:</h2>

        <ul className="list-disc ml-6 text-lg space-y-2">
          <li><b>useState</b> – For managing state variables.</li>
          <li><b>useEffect</b> – For side effects like API calls.</li>
          <li><b>useContext</b> – For accessing context values.</li>
          <li><b>useRef</b> – For DOM references or mutable values.</li>
          <li><b>useMemo</b>, <b>useCallback</b> – For performance optimization.</li>
        </ul>
      </section>

      {/* SYNTAX */}
      <section className="bg-white p-8 sm:p-10 rounded-xl shadow-lg mb-8">

        <h2 className="text-2xl font-semibold text-[#192a56] mb-3">🧩 Syntax:</h2>

        <pre className="bg-[#2d3436] text-[#dfe6e9] p-4 rounded-lg overflow-x-auto">
{`import React, { useState, useEffect } from 'react';

function ExampleComponent() {
  // Declare a state variable
  const [count, setCount] = useState(0);

  // Side effect example
  useEffect(() => {
    document.title = \`Count: \${count}\`;
  }, [count]);

  return (
    <div>
      <h2>Count: {count}</h2>
      <button onClick={() => setCount(count + 1)}>Increase</button>
    </div>
  );
}`}
        </pre>

        {/* Explanation Box */}
        <div className="bg-[#dcdde1] p-5 border-l-4 border-[#718093] rounded mt-5">
          <h3 className="text-xl font-semibold mb-3">📄 Explanation:</h3>
          <ul className="list-disc ml-6 text-lg space-y-2">
            <li><b>useState(0)</b> initializes the state variable <b>count</b> with value 0.</li>
            <li><b>setCount</b> updates the state value.</li>
            <li>
              <b>useEffect</b> triggers whenever <b>count</b> changes and updates the document title.
            </li>
          </ul>
        </div>

      </section>

      {/* RULES OF HOOKS */}
      <section className="bg-white p-8 sm:p-10 rounded-xl shadow-lg mb-8">

        <h2 className="text-2xl font-semibold text-[#192a56] mb-3">🔹 Rules of Hooks:</h2>

        <ul className="list-disc ml-6 text-lg space-y-2">
          <li>Hooks must be used at the <b>top level</b> of your component.</li>
          <li>Hooks should only be called inside <b>React functional components</b> or custom hooks.</li>
        </ul>
      </section>

      {/* ADVANTAGES */}
      <section className="bg-white p-8 sm:p-10 rounded-xl shadow-lg mb-8">

        <h2 className="text-2xl font-semibold text-[#192a56] mb-3">📑 Advantages of Hooks:</h2>

        <ul className="list-disc ml-6 text-lg space-y-2">
          <li>Cleaner and shorter code.</li>
          <li>No need for class components.</li>
          <li>Logic can be reused using custom hooks.</li>
          <li>Improved separation of concerns.</li>
        </ul>
      </section>

      {/* USE CASES */}
      <section className="bg-white p-8 sm:p-10 rounded-xl shadow-lg mb-8">

        <h2 className="text-2xl font-semibold text-[#192a56] mb-3">🧠 Example Use Cases:</h2>

        <ul className="list-disc ml-6 text-lg space-y-2">
          <li>Building a counter app with <b>useState</b>.</li>
          <li>Fetching API data using <b>useEffect</b>.</li>
          <li>Accessing shared/global data using <b>useContext</b>.</li>
        </ul>
      </section>

      {/* CONCLUSION */}
      <section className="bg-white p-8 sm:p-10 rounded-xl shadow-lg mb-8">

        <h2 className="text-2xl font-semibold text-[#192a56] mb-3">✅ Conclusion:</h2>

        <p className="text-lg">
          React Hooks make functional components more powerful and easier to manage.  
          They simplify state handling and side effects, allowing developers to build modern,
          clean, and scalable applications.
        </p>
      </section>

    </div>
  );
};

export default Hooks;
