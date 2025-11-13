import React from "react";

const CSSPersonalInfoCard = () => {
  return (
    <div className="min-h-screen w-full bg-[#f5f7fa] text-[#222] py-10 px-6">
      <div className="w-full bg-white shadow-lg border-t-4 border-[#1a5276] p-10 sm:p-12 rounded-none sm:rounded-xl">

        {/* Title */}
        <h1 className="text-3xl sm:text-4xl font-bold text-center text-[#1a5276] mb-6">
          🧑‍💼 CSS Mini Project — Personal Info Card (Step-by-Step Tutorial)
        </h1>

        <p className="text-lg mb-4">
          In this project, we will build a beautiful <strong className="text-blue-600">Personal Info Card</strong> using pure CSS.  
          This small project helps beginners understand:
        </p>

        <ul className="list-disc list-inside ml-4 mb-6 text-lg">
          <li>CSS Box Model</li>
          <li>Colors & Backgrounds</li>
          <li>Padding, Margin & Border</li>
          <li>Fonts and Text Alignment</li>
          <li>Border-radius & Shadows</li>
          <li>Basic Layout Skills</li>
        </ul>

        <hr className="border-gray-300 my-8" />

        {/* Step 1 */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">🔹 Step 1: Write the HTML Structure</h2>
        <p className="text-lg mb-4">
          We start by creating a simple HTML card layout containing:
        </p>

        <ul className="list-disc list-inside ml-4 mb-6 text-lg">
          <li>Profile Image</li>
          <li>Name</li>
          <li>Bio</li>
          <li>Contact Button</li>
        </ul>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded-lg mb-6 overflow-x-auto">
{`<div class="card">
  <img src="profile.jpg" class="profile-img" />
  <h2 class="name">Bhupendra Singh</h2>
  <p class="bio">Web Developer | JavaScript | React</p>
  <button class="btn">Contact Me</button>
</div>`}
        </pre>

        <hr className="border-gray-300 my-8" />

        {/* Step 2 */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">🔹 Step 2: Add CSS to Style the Card</h2>

        <p className="text-lg mb-4">
          Now let’s style our card using the box model, fonts, colors, and spacing.
        </p>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded-lg mb-6 overflow-x-auto">
{`/* Card Container */
.card {
  width: 300px;
  background-color: white;
  padding: 20px;
  margin: 20px auto;
  text-align: center;
  border-radius: 15px;
  box-shadow: 0px 5px 12px rgba(0,0,0,0.15);
}

/* Profile Image */
.profile-img {
  width: 120px;
  height: 120px;
  object-fit: cover;
  border-radius: 50%;
  border: 4px solid #1a5276;
  margin-bottom: 15px;
}

/* Name */
.name {
  font-size: 24px;
  color: #1a5276;
  font-weight: bold;
  margin-bottom: 10px;
}

/* Bio Text */
.bio {
  color: #555;
  margin-bottom: 20px;
}

/* Button */
.btn {
  padding: 10px 20px;
  background-color: #1a5276;
  color: white;
  border: none;
  border-radius: 10px;
  cursor: pointer;
}
.btn:hover {
  background-color: #154360;
}`}</pre>

        <hr className="border-gray-300 my-8" />

        {/* Step 3: Final Output Preview */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">🔹 Step 3: Final Output Preview</h2>

        <div className="w-full flex justify-center mt-6 mb-10">
          <div className="bg-white shadow-lg border border-gray-200 rounded-2xl p-6 w-72 text-center">
            <img
              src="https://via.placeholder.com/120"
              alt="profile"
              className="w-28 h-28 mx-auto rounded-full border-4 border-[#1a5276] mb-4"
            />
            <h2 className="text-xl font-bold text-[#1a5276]">Bhupendra Singh</h2>
            <p className="text-gray-600 mb-4">Web Developer | JavaScript | React</p>
            <button className="px-4 py-2 bg-[#1a5276] text-white rounded-lg hover:bg-[#154360]">
              Contact Me
            </button>
          </div>
        </div>

        <p className="text-lg text-center mb-10">
          🎉 Your personal info card is complete!  
          This project is great practice for beginners learning **CSS styling & layout**.
        </p>

        <hr className="border-gray-300 my-8" />

        {/* Summary */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">📋 What You Learned</h2>

        <ul className="list-disc list-inside ml-4 mb-10 text-lg space-y-2">
          <li>How to structure a card layout with HTML</li>
          <li>Using CSS box model (margin, padding, border)</li>
          <li>Using border-radius to make rounded corners</li>
          <li>Working with shadows for a lifted effect</li>
          <li>Styling buttons and images</li>
          <li>Creating clean, modern UI components</li>
        </ul>

        {/* Footer */}
        <footer className="text-center text-gray-600 text-sm mt-6">
          <p>
            <strong className="text-blue-600">Author:</strong> Bhupendra Singh <br />
            <strong className="text-blue-600">Upload Date:</strong> November 2025
          </p>
        </footer>

      </div>
    </div>
  );
};

export default CSSPersonalInfoCard;
