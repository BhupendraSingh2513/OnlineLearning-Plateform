import React from "react";

const FormsValidationMiniProjects = () => {
  return (
    <div className="w-full p-4 md:p-6 bg-[#f9fafb] text-gray-800 leading-7">

      {/* Title */}
      <h1 className="text-3xl font-bold text-blue-700 text-center border-b-2 border-blue-500 pb-2 mb-6">
        ⚛️ 4 Mini Projects - Forms and Validation in React
      </h1>

      {/* ------------------- 1. LOGIN FORM ------------------- */}
      <section className="bg-white shadow-md rounded-xl p-6 mb-8">
        <h2 className="text-2xl text-blue-600 font-semibold">1️⃣ Login Form Validation</h2>

        <div className="note-box bg-blue-100 border-l-4 border-blue-500 p-4 rounded-md mt-3">
          🔐 Simple login form with email and password validation.
        </div>

        <pre className="bg-[#1e293b] text-gray-200 p-4 rounded-lg overflow-x-auto mt-4">
{`// LoginForm.jsx
import React, { useState } from "react";

function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.includes("@")) {
      setError("Invalid email format");
    } else if (password.length < 6) {
      setError("Password must be at least 6 characters");
    } else {
      setError("");
      alert("Login Successful ✅");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h3>Login Form</h3>

      <input 
        type="email"
        placeholder="Enter Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      /><br />

      <input 
        type="password"
        placeholder="Enter Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      /><br />

      {error && <p style={{ color: "red" }}>{error}</p>}

      <button type="submit">Login</button>
    </form>
  );
}

export default LoginForm;`}
        </pre>
      </section>

      {/* ------------------- 2. REGISTRATION FORM ------------------- */}
      <section className="bg-white shadow-md rounded-xl p-6 mb-8">
        <h2 className="text-2xl text-blue-600 font-semibold">2️⃣ Registration Form with Validation</h2>

        <div className="note-box bg-blue-100 border-l-4 border-blue-500 p-4 rounded-md mt-3">
          📝 Validates name, email, and password fields.
        </div>

        <pre className="bg-[#1e293b] text-gray-200 p-4 rounded-lg overflow-x-auto mt-4">
{`// RegistrationForm.jsx
import React, { useState } from "react";

function RegistrationForm() {
  const [form, setForm] = useState({ 
    name: "", 
    email: "", 
    password: "" 
  });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    if (!form.name.trim()) newErrors.name = "Name is required";
    if (!form.email.includes("@")) newErrors.email = "Invalid email address";
    if (form.password.length < 6) 
      newErrors.password = "Password must be at least 6 characters";
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
    } else {
      alert("Registration Successful 🎉");
      setErrors({});
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h3>Registration Form</h3>

      <input 
        type="text"
        placeholder="Name"
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
      />
      {errors.name && <p style={{ color: "red" }}>{errors.name}</p>}
      <br />

      <input 
        type="email"
        placeholder="Email"
        value={form.email}
        onChange={(e) => setForm({ ...form, email: e.target.value })}
      />
      {errors.email && <p style={{ color: "red" }}>{errors.email}</p>}
      <br />

      <input 
        type="password"
        placeholder="Password"
        value={form.password}
        onChange={(e) => setForm({ ...form, password: e.target.value })}
      />
      {errors.password && <p style={{ color: "red" }}>{errors.password}</p>}
      <br />

      <button type="submit">Register</button>
    </form>
  );
}

export default RegistrationForm;`}
        </pre>
      </section>

      {/* ------------------- 3. FEEDBACK FORM ------------------- */}
      <section className="bg-white shadow-md rounded-xl p-6 mb-8">
        <h2 className="text-2xl text-blue-600 font-semibold">3️⃣ Feedback Form with Character Limit</h2>

        <div className="note-box bg-blue-100 border-l-4 border-blue-500 p-4 rounded-md mt-3">
          💬 Collects feedback with live character count and validation.
        </div>

        <pre className="bg-[#1e293b] text-gray-200 p-4 rounded-lg overflow-x-auto mt-4">
{`// FeedbackForm.jsx
import React, { useState } from "react";

function FeedbackForm() {
  const [feedback, setFeedback] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (feedback.trim().length < 10) {
      setError("Feedback must be at least 10 characters long");
    } else {
      setError("");
      alert("Thank you for your feedback 🙌");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h3>Feedback Form</h3>

      <textarea 
        value={feedback}
        onChange={(e) => setFeedback(e.target.value)}
        placeholder="Write your feedback..."
        rows="4"
        cols="40"
      ></textarea>

      <p>Characters: {feedback.length}/200</p>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <button type="submit">Submit Feedback</button>
    </form>
  );
}

export default FeedbackForm;`}
        </pre>
      </section>

      {/* ------------------- 4. CONTACT FORM ------------------- */}
      <section className="bg-white shadow-md rounded-xl p-6 mb-8">
        <h2 className="text-2xl text-blue-600 font-semibold">4️⃣ Contact Form with Regex Validation</h2>

        <div className="note-box bg-blue-100 border-l-4 border-blue-500 p-4 rounded-md mt-3">
          📞 Validates email and phone number using regex.
        </div>

        <pre className="bg-[#1e293b] text-gray-200 p-4 rounded-lg overflow-x-auto mt-4">
{`// ContactForm.jsx
import React, { useState } from "react";

function ContactForm() {
  const [form, setForm] = useState({ 
    name: "", 
    email: "", 
    phone: "" 
  });
  
  const [error, setError] = useState("");

  const validate = () => {
    const emailRegex = /^[\\w-\\.]+@([\\w-]+\\.)+[\\w-]{2,4}$/;
    const phoneRegex = /^[0-9]{10}$/;

    if (!form.name.trim()) return "Name is required";
    if (!emailRegex.test(form.email)) return "Invalid email format";
    if (!phoneRegex.test(form.phone)) return "Phone number must be 10 digits";
    
    return "";
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationError = validate();
    if (validationError) {
      setError(validationError);
    } else {
      setError("");
      alert("Message Sent Successfully 📩");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h3>Contact Form</h3>

      <input 
        type="text"
        placeholder="Name"
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
      /><br />

      <input 
        type="email"
        placeholder="Email"
        value={form.email}
        onChange={(e) => setForm({ ...form, email: e.target.value })}
      /><br />

      <input 
        type="text"
        placeholder="Phone (10 digits)"
        value={form.phone}
        onChange={(e) => setForm({ ...form, phone: e.target.value })}
      /><br />

      {error && <p style={{ color: "red" }}>{error}</p>}

      <button type="submit">Send Message</button>
    </form>
  );
}

export default ContactForm;`}
        </pre>
      </section>

      {/* Footer */}
      <footer className="text-center text-gray-500 text-sm mt-10">
        🧠 Created by <b>Bhupendra Singh</b> | 4 Mini Projects - Forms & Validation
      </footer>
    </div>
  );
};

export default FormsValidationMiniProjects;
