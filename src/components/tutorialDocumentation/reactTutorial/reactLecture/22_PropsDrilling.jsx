import React from "react";

const PropsDrilling = () => {
  return (
    <div className="min-h-screen w-full bg-[#f5f7fa] text-[#1f2937] py-10 px-6">
      <div className="w-full bg-white shadow-lg rounded-none sm:rounded-xl p-10 sm:p-12 border-t-4 border-[#1d4ed8]">

        {/* Title */}
        <h1 className="text-3xl sm:text-4xl font-bold text-center text-[#1d4ed8] mb-8 border-b-2 border-[#3b82f6] pb-2">
          ⚛️ Props Drilling & Reusable Components (React Notes)
        </h1>

        {/* Section 1 */}
        <section className="bg-white p-6 my-6 rounded-xl shadow-md">
          <h2 className="text-2xl font-semibold text-[#2563eb] mb-3">1️⃣ Introduction to Props</h2>

          <div className="note-box bg-[#dbeafe] p-4 border-l-4 border-[#3b82f6] rounded mb-4">
            <b>Props</b> (short for "properties") are used to <b>pass data from one component to another</b>.  
            Props are immutable and make components dynamic & reusable.
          </div>

          <pre className="bg-[#1e293b] text-[#e2e8f0] p-4 rounded-lg overflow-x-auto">
{`function Welcome(props) {
  return <h2>Hello, {props.name}!</h2>;
}

function App() {
  return <Welcome name="Bhupendra" />;
}`}
          </pre>
        </section>

        {/* Section 2 */}
        <section className="bg-white p-6 my-6 rounded-xl shadow-md">
          <h2 className="text-2xl font-semibold text-[#2563eb] mb-3">2️⃣ What is Props Drilling?</h2>

          <div className="note-box bg-[#dbeafe] p-4 border-l-4 border-[#3b82f6] rounded mb-4">
            <b>Props Drilling</b> happens when data is passed from parent → child → grandchild  
            even if middle components don't need that data!
          </div>

          <h3 className="text-xl font-semibold text-[#1d4ed8] mb-2">💡 Example:</h3>

          <pre className="bg-[#1e293b] text-[#e2e8f0] p-4 rounded-lg overflow-x-auto">
{`import React from "react";

function GrandChild({ name }) {
  return <h3>Hello, {name}! (From GrandChild)</h3>;
}

function Child({ name }) {
  return (
    <div>
      <h2>Child Component</h2>
      <GrandChild name={name} />
    </div>
  );
}

function Parent() {
  const userName = "Bhupendra";
  return (
    <div>
      <h1>Parent Component</h1>
      <Child name={userName} />
    </div>
  );
}

export default Parent;`}
          </pre>

          <div className="note-box bg-[#dbeafe] p-4 border-l-4 border-[#3b82f6] rounded mt-4">
            ✅ Data flows <b>Parent → Child → GrandChild</b>.  
            This intermediate passing is called <b>Props Drilling</b>.
          </div>
        </section>

        {/* Section 3 */}
        <section className="bg-white p-6 my-6 rounded-xl shadow-md">
          <h2 className="text-2xl font-semibold text-[#2563eb] mb-3">3️⃣ Problems with Props Drilling</h2>

          <ul className="list-disc ml-5 text-lg space-y-2">
            <li>❌ Too many components need to pass unnecessary props.</li>
            <li>❌ Hard to maintain when app grows large.</li>
            <li>❌ Causes component coupling.</li>
            <li>✅ <b>Solution:</b> Use <b>Context API</b> or <b>Redux</b> for global state.</li>
          </ul>
        </section>

        {/* Section 4 */}
        <section className="bg-white p-6 my-6 rounded-xl shadow-md">
          <h2 className="text-2xl font-semibold text-[#2563eb] mb-3">4️⃣ Reusable Components Concept</h2>

          <div className="note-box bg-[#dbeafe] p-4 border-l-4 border-[#3b82f6] rounded mb-4">
            A <b>Reusable Component</b> can be used multiple times with different props,  
            reducing code duplication & boosting maintainability.
          </div>

          <h3 className="text-xl font-semibold text-[#1d4ed8] mb-2">✨ Benefits:</h3>

          <ul className="list-disc ml-5 text-lg space-y-1">
            <li>Less repetitive code (DRY).</li>
            <li>Consistency across UI.</li>
            <li>Dynamic rendering via props.</li>
          </ul>
        </section>

        {/* Section 5 */}
        <section className="bg-white p-6 my-6 rounded-xl shadow-md">
          <h2 className="text-2xl font-semibold text-[#2563eb] mb-3">5️⃣ Example: Reusable Button Component</h2>

          <pre className="bg-[#1e293b] text-[#e2e8f0] p-4 rounded-lg overflow-x-auto">
{`function Button({ label, color, onClick }) {
  return (
    <button
      style={{
        backgroundColor: color,
        color: "white",
        padding: "10px 15px",
        border: "none",
        borderRadius: "5px"
      }}
      onClick={onClick}
    >
      {label}
    </button>
  );
}

function App() {
  return (
    <div>
      <Button label="Save" color="green" onClick={() => alert("Saved!")} />
      <Button label="Delete" color="red" onClick={() => alert("Deleted!")} />
    </div>
  );
}`}
          </pre>

          <div className="note-box bg-[#dbeafe] p-4 border-l-4 border-[#3b82f6] rounded mt-4">
            ✅ Same component, different props → reusable UI.
          </div>
        </section>

        {/* Section 6 */}
        <section className="bg-white p-6 my-6 rounded-xl shadow-md">
          <h2 className="text-2xl font-semibold text-[#2563eb] mb-3">6️⃣ Example: Reusable Card Component</h2>

          <pre className="bg-[#1e293b] text-[#e2e8f0] p-4 rounded-lg overflow-x-auto">
{`function Card({ title, description, image }) {
  return (
    <div style={{
      border: "1px solid #ccc",
      borderRadius: "10px",
      padding: "10px",
      width: "200px"
    }}>
      <img src={image} alt={title} width="100%" />
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
}

function App() {
  return (
    <div style={{ display: "flex" }}>
      <Card
        title="React"
        description="A JavaScript library for UI"
        image="https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg"
      />

      <Card
        title="Node.js"
        description="Backend runtime environment"
        image="https://upload.wikimedia.org/wikipedia/commons/d/d9/Node.js_logo.svg"
      />
    </div>
  );
}`}
          </pre>

          <div className="note-box bg-[#dbeafe] p-4 border-l-4 border-[#3b82f6] rounded mt-4">
            ✅ Same layout, different content → reusable UI structure.
          </div>
        </section>

        {/* Section 7 */}
        <section className="bg-white p-6 my-6 rounded-xl shadow-md">
          <h2 className="text-2xl font-semibold text-[#2563eb] mb-3">7️⃣ Reusable Input Component Example</h2>

          <pre className="bg-[#1e293b] text-[#e2e8f0] p-4 rounded-lg overflow-x-auto">
{`function InputField({ label, type, value, onChange }) {
  return (
    <div>
      <label>{label}: </label>
      <input type={type} value={value} onChange={onChange} />
    </div>
  );
}`}
          </pre>

          <div className="note-box bg-[#dbeafe] p-4 border-l-4 border-[#3b82f6] rounded mt-4">
            📝 Reusable for (name, email, password, search…)
          </div>
        </section>

        {/* Section 8 */}
        <section className="bg-white p-6 my-6 rounded-xl shadow-md">
          <h2 className="text-2xl font-semibold text-[#2563eb] mb-3">8️⃣ Best Practices</h2>

          <ul className="list-disc ml-5 text-lg space-y-2">
            <li>Keep components small & focused.</li>
            <li>Use meaningful prop names.</li>
            <li>Avoid props drilling → use Context/Redux.</li>
            <li>Build UI from reusable components.</li>
          </ul>
        </section>

        {/* Section 9 */}
        <section className="bg-white p-6 my-6 rounded-xl shadow-md">
          <h2 className="text-2xl font-semibold text-[#2563eb] mb-3">9️⃣ Summary</h2>

          <ul className="list-disc ml-5 text-lg space-y-2">
            <li>Props allow data sharing.</li>
            <li>Props drilling = unnecessary deep passing.</li>
            <li>Reusable components keep UI scalable.</li>
            <li>Use Context for global data.</li>
          </ul>

          <div className="note-box bg-[#dbeafe] p-4 border-l-4 border-[#3b82f6] rounded mt-4">
            <code>Reusable Component + Props = Scalable UI Design</code>
          </div>
        </section>

        {/* Footer */}
        <footer className="text-center text-gray-600 text-sm mt-10">
          🧠 Created by <b>Bhupendra Singh</b> | Props Drilling & Reusable Components Notes
        </footer>

      </div>
    </div>
  );
};

export default PropsDrilling;
