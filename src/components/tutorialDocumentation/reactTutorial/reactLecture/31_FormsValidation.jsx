import React from "react";

const FormsValidation = () => {
  return (
    <div className="w-full p-4 md:p-6 bg-[#f9fafb] text-gray-800 leading-7">

      {/* Title */}
      <h1 className="text-3xl font-bold text-blue-700 text-center border-b-2 border-blue-500 pb-2 mb-6">
        ⚛️ Forms and Validation in React
      </h1>

      {/* 1. Introduction */}
      <section className="bg-white shadow-md rounded-xl p-6 mb-6">
        <h2 className="text-2xl text-blue-600 font-semibold">1️⃣ Introduction</h2>

        <div className="bg-gray-200 p-4 border-l-4 border-blue-500 rounded-md mt-3">
          Forms are used to collect user input like name, email, or password.
          React uses state variables to control and validate inputs.
        </div>

        <h3 className="text-xl font-semibold mt-4">💡 Types of Forms:</h3>

        <ul className="list-disc ml-6 mt-2 space-y-1">
          <li><b>Controlled Components:</b> Form values controlled via React state.</li>
          <li><b>Uncontrolled Components:</b> Manage values using <code>ref</code>.</li>
        </ul>
      </section>

      {/* 2. Controlled Form Example */}
      <section className="bg-white shadow-md rounded-xl p-6 mb-6">
        <h2 className="text-2xl text-blue-600 font-semibold">
          2️⃣ Controlled Form Example (useState)
        </h2>

        <pre className="bg-[#1e293b] text-gray-200 p-4 rounded-lg overflow-x-auto mt-3">
{`// ControlledForm.jsx
import React, { useState } from "react";

function ControlledForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(\`Name: \${name}, Email: \${email}\`);
  };

  return (
    <form onSubmit={handleSubmit}>
      <label>Name:</label>
      <input 
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />

      <label>Email:</label>
      <input 
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />

      <button type="submit">Submit</button>
    </form>
  );
}

export default ControlledForm;`}
        </pre>

        <div className="bg-gray-200 p-4 border-l-4 border-blue-500 rounded-md mt-3">
          Controlled forms allow real-time validation and control of input values.
        </div>
      </section>

      {/* 3. Basic Validation Example */}
      <section className="bg-white shadow-md rounded-xl p-6 mb-6">
        <h2 className="text-2xl text-blue-600 font-semibold">
          3️⃣ Basic Validation Example
        </h2>

        <pre className="bg-[#1e293b] text-gray-200 p-4 rounded-lg overflow-x-auto mt-3">
{`// FormValidation.jsx
import React, { useState } from "react";

function FormValidation() {
  const [formData, setFormData] = useState({ 
    name: "", 
    email: "", 
    password: "" 
  });
  
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.includes("@")) newErrors.email = "Invalid email";
    if (formData.password.length < 6)
      newErrors.password = "Password must be at least 6 characters";
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
    } else {
      alert("Form Submitted Successfully ✅");
      setErrors({});
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ maxWidth: "400px" }}>
      <h3>📝 Registration Form</h3>

      <label>Name:</label>
      <input 
        type="text" 
        name="name"
        value={formData.name}
        onChange={handleChange}
      />
      {errors.name && <p style={{ color: "red" }}>{errors.name}</p>}

      <label>Email:</label>
      <input 
        type="email" 
        name="email"
        value={formData.email}
        onChange={handleChange}
      />
      {errors.email && <p style={{ color: "red" }}>{errors.email}</p>}

      <label>Password:</label>
      <input 
        type="password" 
        name="password"
        value={formData.password}
        onChange={handleChange}
      />
      {errors.password && <p style={{ color: "red" }}>{errors.password}</p>}

      <button type="submit">Register</button>
    </form>
  );
}

export default FormValidation;`}
        </pre>

        <div className="bg-gray-200 p-4 border-l-4 border-blue-500 rounded-md mt-3">
          Validates required fields, email format, and minimum password length.
        </div>
      </section>

      {/* 4. Mini Project — Registration Form */}
      <section className="bg-white shadow-md rounded-xl p-6 mb-6">
        <h2 className="text-2xl text-blue-600 font-semibold">
          4️⃣ Mini Project — Registration Form
        </h2>

        <pre className="bg-[#1e293b] text-gray-200 p-4 rounded-lg overflow-x-auto">
{`// App.jsx
import React from "react";
import FormValidation from "./FormValidation";

function App() {
  return (
    <div 
      style={{ display: "flex", justifyContent: "center", marginTop: "40px" }}
    >
      <FormValidation />
    </div>
  );
}

export default App;`}
        </pre>

        <div className="bg-gray-200 p-4 border-l-4 border-blue-500 rounded-md mt-3">
          Shows a fully functional registration form with dynamic validation.
        </div>
      </section>

      {/* 5. Advanced Tips */}
      <section className="bg-white shadow-md rounded-xl p-6 mb-6">
        <h2 className="text-2xl text-blue-600 font-semibold">
          5️⃣ Advanced Validation Tips
        </h2>

        <ul className="list-disc ml-6 mt-2 space-y-1">
          <li>Use regex for strong validation patterns.</li>
          <li>Use <b>Formik</b> or <b>React Hook Form</b> for complex forms.</li>
          <li>Use <code>onBlur</code> for better user experience.</li>
          <li>Use <b>yup</b> schema for scalable form validation.</li>
        </ul>

        <pre className="bg-[#1e293b] text-gray-200 p-4 rounded-lg mt-4">
{`// Regex email validation
if (!/^[\\w-.]+@([\\w-]+\\.)+[\\w-]{2,4}$/.test(formData.email)) {
  newErrors.email = "Invalid email format";
}`}
        </pre>
      </section>

      {/* 6. Uncontrolled Example */}
      <section className="bg-white shadow-md rounded-xl p-6 mb-6">
        <h2 className="text-2xl text-blue-600 font-semibold">
          6️⃣ Uncontrolled Component Example
        </h2>

        <pre className="bg-[#1e293b] text-gray-200 p-4 rounded-lg overflow-x-auto">
{`// UncontrolledForm.jsx
import React, { useRef } from "react";

function UncontrolledForm() {
  const nameRef = useRef();
  const emailRef = useRef();

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(\`Name: \${nameRef.current.value}, Email: \${emailRef.current.value}\`);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input type="text" placeholder="Name" ref={nameRef} /><br />
      <input type="email" placeholder="Email" ref={emailRef} /><br />
      <button>Submit</button>
    </form>
  );
}

export default UncontrolledForm;`}
        </pre>

        <div className="bg-gray-200 p-4 border-l-4 border-blue-500 rounded-md mt-3">
          Uncontrolled forms use <b>refs</b> to access DOM values — less common.
        </div>
      </section>

      {/* 7. Summary */}
      <section className="bg-white shadow-md rounded-xl p-6 mb-10">
        <h2 className="text-2xl text-blue-600 font-semibold">7️⃣ Summary</h2>

        <ul className="list-disc ml-6 space-y-1">
          <li>Use controlled components with <code>useState</code> for clean validation.</li>
          <li>Store form values and errors in state.</li>
          <li>Use <code>preventDefault()</code> to stop auto submission.</li>
          <li>Render validation errors using conditions.</li>
        </ul>

        <div className="bg-gray-200 p-4 border-l-4 border-blue-500 rounded-md mt-4">
          <b>Formula:</b>  
          <code>useState + validate() + handleSubmit() = Complete Form Validation</code>
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center text-gray-500 text-sm">
        🧠 Created by <b>Bhupendra Singh</b> | Forms & Validation Notes
      </footer>
    </div>
  );
};

export default FormsValidation;
