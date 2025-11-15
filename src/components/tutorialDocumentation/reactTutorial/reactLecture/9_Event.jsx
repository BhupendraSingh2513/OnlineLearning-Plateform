import React from "react";

const Events = () => {
  return (
    <div className="min-h-screen bg-[#f5f6fa] text-[#2f3640] py-10 px-6 leading-relaxed">

      {/* TITLE */}
      <h1 className="text-3xl sm:text-4xl font-bold text-center text-[#273c75] border-b-4 border-[#40739e] pb-2 mb-10">
        React Events – Input & Display Text on Button Click
      </h1>

      {/* INTRODUCTION */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold text-[#192a56] mb-3">📘 Introduction:</h2>
        <p className="text-lg">
          In React, <b>events</b> are actions triggered by user interactions such as typing, clicking, or hovering.
          React uses <b>camelCase</b> syntax for events like{" "}
          <code className="bg-gray-200 px-1 rounded">onClick</code> and{" "}
          <code className="bg-gray-200 px-1 rounded">onChange</code>.
        </p>
      </section>

      {/* EVENT TYPES */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold text-[#192a56] mb-3">⚙️ Common Event Types:</h2>

        <ul className="list-disc ml-6 space-y-2 text-lg">
          <li><b>onClick</b> – triggers when an element is clicked.</li>
          <li><b>onChange</b> – runs when the input value changes.</li>
          <li><b>onSubmit</b> – runs when a form is submitted.</li>
          <li><b>onMouseOver</b> – triggers when mouse hovers over an element.</li>
        </ul>
      </section>

      {/* MAIN EXAMPLE */}
      <section className="mb-12">
        <h2 className="text-2xl font-semibold text-[#192a56] mb-3">
          🧩 Example: Input Text + Display on Button Click
        </h2>
        <p className="text-lg mb-4">
          Here we use <code className="bg-gray-200 px-1 rounded">useState</code> to store user input and display it on button click.
        </p>

        <div className="bg-gray-200 p-4 border-l-4 border-gray-500 rounded mb-6">
          <h3 className="text-xl font-semibold mb-2">💻 Code Example:</h3>
          <pre className="bg-slate-800 text-slate-200 p-4 rounded-lg overflow-x-auto">
{`import React, { useState } from "react";

function InputDisplayApp() {
  const [inputText, setInputText] = useState("");
  const [displayText, setDisplayText] = useState("");

  const handleInputChange = (e) => {
    setInputText(e.target.value);
  };

  const handleButtonClick = () => {
    setDisplayText(inputText);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>React Event Example</h2>

      <input
        type="text"
        value={inputText}
        onChange={handleInputChange}
        placeholder="Type something..."
      />

      <button onClick={handleButtonClick} style={{ marginLeft: "10px" }}>
        Display Text
      </button>

      <h3 style={{ marginTop: "20px" }}>{displayText}</h3>
    </div>
  );
}

export default InputDisplayApp;`}
          </pre>
        </div>
      </section>

      {/* OUTPUT */}
      <section className="mb-10">
        <h3 className="text-xl font-semibold text-[#192a56] mb-3">📄 Output:</h3>

        <ul className="list-disc ml-6 text-lg space-y-2">
          <li>User types text in the input box.</li>
          <li>When button is clicked, entered text appears below.</li>
        </ul>
      </section>

      {/* CONCEPTS */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold text-[#192a56] mb-3">🧠 Concept Breakdown:</h2>

        <ul className="list-disc ml-6 text-lg space-y-2">
          <li><code className="bg-gray-200 px-1 rounded">onChange</code> captures input in real time.</li>
          <li><code className="bg-gray-200 px-1 rounded">onClick</code> triggers when button is clicked.</li>
          <li>Two <code className="bg-gray-200 px-1 rounded">useState</code> hooks manage input & output.</li>
        </ul>
      </section>

      {/* KEY POINTS */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold text-[#192a56] mb-3">✅ Key Points:</h2>

        <ul className="list-disc ml-6 text-lg space-y-2">
          <li>Always handle inputs with state for real-time updates.</li>
          <li>React events use <b>camelCase</b>.</li>
          <li>Handlers are passed as <b>functions</b>, not strings.</li>
        </ul>
      </section>

      {/* CONCLUSION */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold text-[#192a56] mb-3">🔚 Conclusion:</h2>
        <p className="text-lg">
          React Events help build interactive UI.  
          By mixing <b>event handlers</b> with <b>state management</b> (Hooks),  
          developers can create powerful and dynamic components.
        </p>
      </section>

    </div>
  );
};

export default Events;
