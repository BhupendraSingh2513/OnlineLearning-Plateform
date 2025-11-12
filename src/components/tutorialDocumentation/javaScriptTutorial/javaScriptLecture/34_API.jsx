import React from "react";

const API = () => {
  return (
    <div className="min-h-screen w-full bg-[#f5f7fa] text-[#222] py-10 px-6">
      <div className="w-full bg-white shadow-lg rounded-none sm:rounded-xl p-10 sm:p-12 border-t-4 border-[#1a5276]">
        {/* Main Title */}
        <h1 className="text-3xl sm:text-4xl font-bold text-center text-[#1a5276] mb-6">
          🌐 API (Application Programming Interface)
        </h1>

        {/* Definition */}
        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">📘 Definition</h2>
          <p className="text-lg mb-4">
            An <strong className="text-blue-600">API (Application Programming Interface)</strong> is a set of
            rules and definitions that allow different software applications to communicate with each other.
            It acts as a bridge between the <strong className="text-blue-600">client (front-end)</strong> and
            the <strong className="text-blue-600">server (back-end)</strong>.
          </p>
          <p className="text-lg mb-8">
            APIs let developers access data or services from another application without needing to know its
            internal logic or source code.
          </p>
        </section>

        <hr className="border-gray-300 my-8" />

        {/* Syntax */}
        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">🧩 Basic Fetch API Syntax</h2>
          <pre className="bg-gray-100 border-l-4 border-[#1a5276] p-4 rounded-lg text-sm overflow-x-auto mb-6">
{`fetch('API_URL')
  .then(response => response.json())
  .then(data => console.log(data))
  .catch(error => console.error('Error:', error));`}
          </pre>
        </section>

        <hr className="border-gray-300 my-8" />

        {/* Types */}
        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">🧱 Types of APIs</h2>
          <ul className="list-disc list-inside ml-4 mb-6 text-lg">
            <li>Browser APIs</li>
            <li>Third-Party APIs</li>
            <li>REST API</li>
            <li>Fetch API</li>
          </ul>
        </section>

        <hr className="border-gray-300 my-8" />

        {/* Browser APIs */}
        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">1️⃣ Browser APIs</h2>
          <p className="text-lg mb-4">
            Browser APIs are built into web browsers and allow interaction with browser features like the{" "}
            <strong className="text-blue-600">DOM</strong>, location, or storage.
          </p>

          <h3 className="text-xl font-semibold text-[#1a5276] mt-4 mb-2">📍 Example – Geolocation API</h3>
          <pre className="bg-gray-100 border-l-4 border-[#1a5276] p-4 rounded-lg text-sm overflow-x-auto mb-6">
{`navigator.geolocation.getCurrentPosition(function(position) {
  console.log("Latitude:", position.coords.latitude);
  console.log("Longitude:", position.coords.longitude);
});`}
          </pre>

          <h3 className="text-xl font-semibold text-[#1a5276] mt-4 mb-2">💾 Example – Local Storage API</h3>
          <pre className="bg-gray-100 border-l-4 border-[#1a5276] p-4 rounded-lg text-sm overflow-x-auto mb-6">
{`localStorage.setItem('username', 'Bhupendra');
console.log(localStorage.getItem('username')); // Output: Bhupendra`}
          </pre>
        </section>

        <hr className="border-gray-300 my-8" />

        {/* Third-Party APIs */}
        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">2️⃣ Third-Party APIs</h2>
          <p className="text-lg mb-4">
            Created by external providers (like{" "}
            <strong className="text-blue-600">Google</strong>,{" "}
            <strong className="text-blue-600">YouTube</strong>,{" "}
            <strong className="text-blue-600">OpenWeather</strong>, or{" "}
            <strong className="text-blue-600">OpenAI</strong>) — used to access their data and services.
          </p>

          <h3 className="text-xl font-semibold text-[#1a5276] mt-4 mb-2">🌦 Example – OpenWeatherMap API</h3>
          <pre className="bg-gray-100 border-l-4 border-[#1a5276] p-4 rounded-lg text-sm overflow-x-auto mb-6">
{`fetch('https://api.openweathermap.org/data/2.5/weather?q=Delhi&appid=YOUR_API_KEY')
  .then(response => response.json())
  .then(data => console.log(data))
  .catch(error => console.error('Error:', error));`}
          </pre>

          <h3 className="text-xl font-semibold text-[#1a5276] mt-4 mb-2">🐙 Example – GitHub API</h3>
          <pre className="bg-gray-100 border-l-4 border-[#1a5276] p-4 rounded-lg text-sm overflow-x-auto mb-6">
{`fetch('https://api.github.com/users/BhupendraSingh')
  .then(response => response.json())
  .then(data => console.log(data))
  .catch(error => console.error('Error:', error));`}
          </pre>
        </section>

        <hr className="border-gray-300 my-8" />

        {/* REST API */}
        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">3️⃣ REST API (CRUD Operations)</h2>
          <p className="text-lg mb-4">
            REST APIs use HTTP methods like <strong className="text-blue-600">GET</strong>,{" "}
            <strong className="text-blue-600">POST</strong>,{" "}
            <strong className="text-blue-600">PUT</strong>, and{" "}
            <strong className="text-blue-600">DELETE</strong> to perform CRUD operations and typically return JSON.
          </p>

          {/* CRUD Examples */}
          {["GET", "POST", "PUT", "DELETE"].map((method, i) => (
            <div key={i}>
              <h3 className="text-xl font-semibold text-[#1a5276] mt-4 mb-2">🔹 {method} Request</h3>
              <pre className="bg-gray-100 border-l-4 border-[#1a5276] p-4 rounded-lg text-sm overflow-x-auto mb-6">
{`// Example of ${method} request using fetch`}
              </pre>
            </div>
          ))}
        </section>

        <hr className="border-gray-300 my-8" />

        {/* Fetch API */}
        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">4️⃣ Fetch API</h2>
          <p className="text-lg mb-4">
            The <strong className="text-blue-600">Fetch API</strong> provides a modern way to make HTTP requests using Promises,
            replacing the older <strong className="text-blue-600">XMLHttpRequest</strong>.
          </p>

          <h3 className="text-xl font-semibold text-[#1a5276] mt-4 mb-2">🔹 Simple Fetch Example</h3>
          <pre className="bg-gray-100 border-l-4 border-[#1a5276] p-4 rounded-lg text-sm overflow-x-auto mb-6">
{`fetch('https://api.github.com/users')
  .then(response => response.json())
  .then(users => console.log(users))
  .catch(error => console.error('Error:', error));`}
          </pre>

          <h3 className="text-xl font-semibold text-[#1a5276] mt-4 mb-2">🔹 Fetch with Async/Await</h3>
          <pre className="bg-gray-100 border-l-4 border-[#1a5276] p-4 rounded-lg text-sm overflow-x-auto mb-6">
{`async function getData() {
  try {
    const response = await fetch('https://api.github.com/users');
    const data = await response.json();
    console.log(data);
  } catch (error) {
    console.error('Error:', error);
  }
}

getData();`}
          </pre>
        </section>

        <hr className="border-gray-300 my-8" />

        {/* Conclusion */}
        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">🧠 Conclusion</h2>
          <p className="text-lg mb-8">
            APIs are the backbone of modern web development, allowing smooth communication between
            client and server, and enabling developers to access data from external services easily
            and efficiently.
          </p>
        </section>

        <hr className="border-gray-300 my-8" />

        {/* Footer */}
        <footer className="text-center text-gray-600 text-sm mt-10">
          <p>
            <strong className="text-blue-600">Author:</strong> Bhupendra Singh <br />
            <strong className="text-blue-600">Upload Date:</strong> October 2025
          </p>
        </footer>
      </div>
    </div>
  );
};

export default API;
