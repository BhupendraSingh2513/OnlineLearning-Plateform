import React, { useState, useContext } from "react";
import { ThemeContext } from "../../../../contexts/ThemeContext";

const ContactFeedbackForm = () => {
  const { darkMode } = useContext(ThemeContext);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "Feedback",
    message: "",
    rating: 0,
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleRating = (stars) => {
    setFormData((prev) => ({ ...prev, rating: stars }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.message) {
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 5000);
      setFormData({
        name: "",
        email: "",
        subject: "Feedback",
        message: "",
        rating: 0,
      });
    } else {
      alert("⚠️ Please fill all required fields!");
    }
  };

  return (
    <div
      className={`min-h-screen w-full py-10 px-4 sm:px-8 transition-all duration-300 ${
        darkMode ? "bg-gray-900 text-gray-100" : "bg-[#f5f7fa] text-[#222]"
      }`}
    >
      <div
        className={`w-full shadow-lg rounded-none p-8 sm:p-10 border-t-4 transition-all duration-300 ${
          darkMode ? "bg-gray-800 border-blue-400" : "bg-white border-[#1a5276]"
        }`}
      >
        {/* Title */}
        <h1
          className={`text-4xl font-bold text-center mb-8 ${
            darkMode ? "text-blue-300" : "text-[#1a5276]"
          }`}
        >
          📬 HTML — Advanced Contact & Feedback Form
        </h1>

        {/* Introduction */}
        <p className="text-lg mb-4">
          A{" "}
          <strong className={darkMode ? "text-blue-300" : "text-blue-600"}>
            Contact or Feedback Form
          </strong>{" "}
          allows users to share feedback, report issues, or send you a message
          directly. Below is a complete example with validation and star rating.
        </p>

        <hr className="my-8 border-gray-300 dark:border-gray-600" />

        {/* Code Structure */}
        <h2
          className={`text-2xl font-semibold mb-3 ${
            darkMode ? "text-blue-300" : "text-[#0d47a1]"
          }`}
        >
          🔹 Example Structure
        </h2>

        <pre
          className={`p-5 rounded-lg mb-6 overflow-x-auto border ${
            darkMode
              ? "bg-gray-800 border-gray-700 text-pink-300"
              : "bg-gray-100 border-gray-300 text-[#d63384]"
          }`}
        >{`<form action="/submit" method="post">
  <input type="text" name="name" placeholder="Full Name" required>
  <input type="email" name="email" placeholder="Email" required>
  <select name="subject">
    <option>Feedback</option>
    <option>Support</option>
    <option>Suggestion</option>
  </select>
  <textarea name="message"></textarea>
  <button type="submit">Send</button>
</form>`}</pre>

        <hr className="my-8 border-gray-300 dark:border-gray-600" />

        {/* Demo Form */}
        <h2
          className={`text-2xl font-semibold mb-3 ${
            darkMode ? "text-blue-300" : "text-[#0d47a1]"
          }`}
        >
          🧩 Live Demo: Enhanced Contact + Feedback Form
        </h2>

        <div
          className={`p-6 rounded-lg mb-8 border transition-all ${
            darkMode ? "bg-gray-800 border-blue-400" : "bg-[#eef5ff] border-[#1a5276]"
          }`}
        >
          {!submitted ? (
            <form
              onSubmit={handleSubmit}
              className="max-w-lg mx-auto space-y-4 transition-all"
            >
              {/* Name */}
              <div>
                <label className="block font-medium mb-1">Full Name:</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  required
                  className={`w-full p-2 rounded-md border outline-none focus:ring-2 ${
                    darkMode
                      ? "bg-gray-700 border-gray-600 focus:ring-blue-400 text-white"
                      : "bg-white border-gray-300 focus:ring-[#1a5276]"
                  }`}
                />
              </div>

              {/* Email */}
              <div>
                <label className="block font-medium mb-1">Email Address:</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  required
                  className={`w-full p-2 rounded-md border outline-none focus:ring-2 ${
                    darkMode
                      ? "bg-gray-700 border-gray-600 focus:ring-blue-400 text-white"
                      : "bg-white border-gray-300 focus:ring-[#1a5276]"
                  }`}
                />
              </div>

              {/* Subject */}
              <div>
                <label className="block font-medium mb-1">Subject:</label>
                <select
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className={`w-full p-2 rounded-md border outline-none focus:ring-2 ${
                    darkMode
                      ? "bg-gray-700 border-gray-600 focus:ring-blue-400 text-white"
                      : "bg-white border-gray-300 focus:ring-[#1a5276]"
                  }`}
                >
                  <option>Feedback</option>
                  <option>Support</option>
                  <option>Suggestion</option>
                  <option>Other</option>
                </select>
              </div>

              {/* Rating */}
              <div>
                <label className="block font-medium mb-2">
                  Rate Our Website:
                </label>
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <span
                      key={star}
                      onClick={() => handleRating(star)}
                      className={`text-3xl cursor-pointer ${
                        star <= formData.rating
                          ? "text-yellow-400"
                          : darkMode
                          ? "text-gray-600"
                          : "text-gray-300"
                      }`}
                    >
                      ★
                    </span>
                  ))}
                </div>
              </div>

              {/* Message */}
              <div>
                <label className="block font-medium mb-1">Message:</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="4"
                  placeholder="Write your message..."
                  required
                  className={`w-full p-2 rounded-md border outline-none focus:ring-2 ${
                    darkMode
                      ? "bg-gray-700 border-gray-600 focus:ring-blue-400 text-white"
                      : "bg-white border-gray-300 focus:ring-[#1a5276]"
                  }`}
                ></textarea>
              </div>

              {/* Buttons */}
              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  type="submit"
                  className="flex-1 bg-[#1a5276] text-white py-2 rounded-md font-semibold hover:bg-[#154360] transition"
                >
                  ✉️ Submit Feedback
                </button>

                <button
                  type="reset"
                  onClick={() =>
                    setFormData({
                      name: "",
                      email: "",
                      subject: "Feedback",
                      message: "",
                      rating: 0,
                    })
                  }
                  className={`flex-1 py-2 rounded-md font-semibold transition ${
                    darkMode
                      ? "bg-gray-600 hover:bg-gray-500 text-white"
                      : "bg-gray-400 hover:bg-gray-500 text-white"
                  }`}
                >
                  🔄 Reset
                </button>
              </div>
            </form>
          ) : (
            <div className="text-center text-green-500 text-xl font-semibold py-6">
              ✅ Thank you! Your feedback has been submitted successfully.
            </div>
          )}
        </div>

        <hr className="my-8 border-gray-300 dark:border-gray-600" />

        {/* Summary */}
        <h2
          className={`text-2xl font-semibold mb-3 ${
            darkMode ? "text-blue-300" : "text-[#0d47a1]"
          }`}
        >
          📋 Summary
        </h2>

        <ul className="list-disc list-inside text-lg ml-4 mb-6">
          <li>Interactive contact + feedback form.</li>
          <li>Star rating, reset button, and validation included.</li>
          <li>Fully responsive and beginner-friendly.</li>
          <li>Now fully supports Dark Mode 🌙</li>
        </ul>

        {/* Footer */}
        <footer
          className={`text-center text-sm mt-10 ${
            darkMode ? "text-gray-300" : "text-gray-600"
          }`}
        >
          <p>
            <strong className={darkMode ? "text-blue-300" : "text-blue-600"}>
              Author:
            </strong>{" "}
            Bhupendra Singh
            <br />
            <strong className={darkMode ? "text-blue-300" : "text-blue-600"}>
              Upload Date:
            </strong>{" "}
            November 2025
          </p>
        </footer>
      </div>
    </div>
  );
};

export default ContactFeedbackForm;
