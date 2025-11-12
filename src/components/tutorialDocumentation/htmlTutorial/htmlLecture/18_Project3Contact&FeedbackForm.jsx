import React, { useState } from "react";

const ContactFeedbackForm = () => {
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
    <div className="min-h-screen w-full bg-[#f5f7fa] text-[#222] py-10 px-4 sm:px-8">
      <div className="w-full bg-white shadow-lg rounded-none p-8 sm:p-10 border-t-4 border-[#1a5276]">
        {/* Title */}
        <h1 className="text-4xl font-bold text-center text-[#1a5276] mb-8">
          📬 HTML — Advanced Contact & Feedback Form
        </h1>

        {/* Introduction */}
        <p className="text-lg mb-4">
          A <strong className="text-blue-600">Contact or Feedback Form</strong>{" "}
          allows users to send messages, report issues, or share feedback
          directly from your website. Let’s explore how to build one with
          multiple features.
        </p>

        <hr className="border-gray-300 my-8" />

        {/* Code Structure */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🔹 Example Structure
        </h2>
        <pre className="bg-gray-100 text-[#d63384] p-5 rounded-lg mb-6 overflow-x-auto">
{`<form action="/submit" method="post">
  <input type="text" name="name" placeholder="Full Name" required>
  <input type="email" name="email" placeholder="Email Address" required>
  <select name="subject">
    <option>Feedback</option>
    <option>Support</option>
    <option>Suggestion</option>
  </select>
  <textarea name="message" rows="4" placeholder="Your message"></textarea>
  <button type="submit">Send</button>
</form>`}
        </pre>

        <p className="text-lg mb-6">
          Let’s see a live example with star ratings ⭐, form validation, and
          user feedback below.
        </p>

        <hr className="border-gray-300 my-8" />

        {/* Live Demo Form */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🧩 Live Demo: Enhanced Contact + Feedback Form
        </h2>

        <div className="bg-[#eef5ff] border border-[#1a5276] p-6 rounded-lg mb-8">
          {!submitted ? (
            <form
              onSubmit={handleSubmit}
              className="max-w-lg mx-auto space-y-4 transition-all"
            >
              {/* Name */}
              <div>
                <label
                  htmlFor="name"
                  className="block text-gray-700 font-medium mb-1"
                >
                  Full Name:
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#1a5276] outline-none"
                  required
                />
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="block text-gray-700 font-medium mb-1"
                >
                  Email Address:
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#1a5276] outline-none"
                  required
                />
              </div>

              {/* Subject */}
              <div>
                <label
                  htmlFor="subject"
                  className="block text-gray-700 font-medium mb-1"
                >
                  Subject:
                </label>
                <select
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#1a5276] outline-none"
                >
                  <option>Feedback</option>
                  <option>Support</option>
                  <option>Suggestion</option>
                  <option>Other</option>
                </select>
              </div>

              {/* Rating */}
              <div>
                <label className="block text-gray-700 font-medium mb-2">
                  Rate Our Website:
                </label>
                <div className="flex gap-1 justify-center sm:justify-start">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <span
                      key={star}
                      onClick={() => handleRating(star)}
                      className={`text-3xl cursor-pointer ${
                        star <= formData.rating
                          ? "text-yellow-500"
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
                <label
                  htmlFor="message"
                  className="block text-gray-700 font-medium mb-1"
                >
                  Message:
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="4"
                  placeholder="Write your message here..."
                  className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#1a5276] outline-none"
                  required
                ></textarea>
              </div>

              {/* Buttons */}
              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  type="submit"
                  className="flex-1 bg-[#1a5276] text-white py-2 rounded-md font-semibold hover:bg-[#154360] transition-colors"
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
                  className="flex-1 bg-gray-400 text-white py-2 rounded-md font-semibold hover:bg-gray-500 transition-colors"
                >
                  🔄 Reset
                </button>
              </div>
            </form>
          ) : (
            <div className="text-center text-green-700 text-xl font-semibold py-6">
              ✅ Thank you! Your feedback has been submitted successfully.
            </div>
          )}
        </div>

        <p className="text-lg mb-6">
          This interactive form provides validation, star rating feedback, and
          a success message after submission.
        </p>

        <hr className="border-gray-300 my-8" />

        {/* Best Practices */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          💡 Best Practices for Forms
        </h2>
        <ul className="list-disc list-inside text-lg ml-4 mb-6">
          <li>✅ Use descriptive labels for every input field.</li>
          <li>✅ Add placeholder text to guide users.</li>
          <li>✅ Mark important fields as <strong>required</strong>.</li>
          <li>✅ Include error handling and confirmation messages.</li>
          <li>✅ Provide clear and accessible button labels.</li>
          <li>✅ Group related fields with spacing for readability.</li>
        </ul>

        <hr className="border-gray-300 my-8" />

        {/* Summary */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">📋 Summary</h2>
        <ul className="list-disc list-inside text-lg ml-4 mb-6">
          <li>HTML forms help collect user data efficiently.</li>
          <li>Enhanced UX with star ratings, reset, and validation.</li>
          <li>Use semantic elements and proper attributes.</li>
          <li>Always ensure accessibility and keyboard navigation.</li>
        </ul>

        {/* Footer */}
        <footer className="text-center text-gray-600 text-sm mt-10">
          <p>
            <strong className="text-blue-600">Author:</strong> Bhupendra Singh
            <br />
            <strong className="text-blue-600">Upload Date:</strong> November 2025
          </p>
        </footer>
      </div>
    </div>
  );
};

export default ContactFeedbackForm;
