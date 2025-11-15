import React from "react";

const UseState = () => {
  return (
    <div className="min-h-screen bg-[#f5f6fa] text-[#2f3640] py-10 px-6 leading-relaxed">

      {/* MAIN HEADING */}
      <h1 className="text-3xl sm:text-4xl font-bold text-center text-[#273c75] border-b-4 border-[#40739e] pb-2 mb-10">
        React useState Hook
      </h1>

      {/* INTRO */}
      <section className="bg-white p-8 sm:p-10 rounded-xl shadow-lg mb-8">
        <p className="text-lg">
          <b>useState</b> is a React Hook that allows you to add <b>state</b> (data that changes over time)
          inside functional components.
        </p>
      </section>

      {/* SYNTAX */}
      <section className="bg-white p-8 sm:p-10 rounded-xl shadow-lg mb-8">
        <h2 className="text-2xl font-semibold text-[#192a56] mb-3">📘 Syntax:</h2>

        <pre className="bg-[#2d3436] text-[#dfe6e9] p-4 rounded-lg overflow-x-auto mb-5">
{`const [state, setState] = useState(initialValue);`}
        </pre>

        <ul className="list-disc ml-6 text-lg space-y-2">
          <li><b>state:</b> Current value of the variable.</li>
          <li><b>setState:</b> Function used to update the value.</li>
          <li><b>initialValue:</b> Default value assigned at the beginning.</li>
        </ul>
      </section>

      <hr className="my-8 border-gray-300" />

      {/* COUNTER EXAMPLE */}
      <section className="bg-white p-8 sm:p-10 rounded-xl shadow-lg mb-8">

        <h2 className="text-2xl font-semibold text-[#192a56] mb-3">
          ⚙️ Example: Counter App using useState
        </h2>

        <p className="text-lg mb-4">
          The Counter App uses <code className="bg-gray-100 px-1.5 py-0.5 rounded">useState</code> to track and update a number
          when the user clicks <b>+</b> or <b>-</b> buttons.
        </p>

        <h3 className="text-xl font-semibold text-[#192a56] mb-3">🔹 Steps:</h3>

        <ol className="list-decimal ml-6 text-lg space-y-2">
          <li>Import <code className="bg-gray-100 px-1.5 py-0.5 rounded">useState</code> from React.</li>
          <li>Create a counter variable using <code className="bg-gray-100 px-1.5 py-0.5 rounded">useState(0)</code>.</li>
          <li>Use buttons to increase or decrease the count.</li>
        </ol>

        {/* Code Example */}
        <div className="bg-[#dcdde1] p-5 border-l-4 border-[#718093] rounded mt-6">
          <h3 className="text-xl font-semibold mb-3">💻 Code Example:</h3>
          
          <pre className="bg-[#2d3436] text-[#dfe6e9] p-4 rounded-lg overflow-x-auto">
{`import React, { useState } from "react";

function CounterApp() {
  const [count, setCount] = useState(0);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Counter App</h2>
      <h3>Count: {count}</h3>
      <button onClick={() => setCount(count + 1)}>+</button>
      <button onClick={() => setCount(count - 1)} style={{ marginLeft: "10px" }}>-</button>
    </div>
  );
}

export default CounterApp;`}
          </pre>
        </div>
      </section>

      {/* OUTPUT */}
      <section className="bg-white p-8 sm:p-10 rounded-xl shadow-lg mb-8">

        <h3 className="text-2xl font-semibold text-[#192a56] mb-3">📄 Output:</h3>

        <ul className="list-disc ml-6 text-lg space-y-1">
          <li>Displays current count (starting at 0).</li>
          <li>Clicking “+” increases the count.</li>
          <li>Clicking “–” decreases the count.</li>
        </ul>
      </section>

      {/* KEY POINTS */}
      <section className="bg-white p-8 sm:p-10 rounded-xl shadow-lg">

        <h2 className="text-2xl font-semibold text-[#192a56] mb-3">🧠 Key Points:</h2>

        <ul className="list-disc ml-6 text-lg space-y-2">
          <li>Each click re-renders the component with updated state.</li>
          <li>Never update state directly — always use the setter function.</li>
          <li>You can use multiple <code className="bg-gray-100 px-1.5 py-0.5 rounded">useState</code> hooks in one component.</li>
        </ul>

      </section>

    </div>
  );
};

export default UseState;
