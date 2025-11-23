import React, { useContext } from "react";
import { ThemeContext } from "../../../../contexts/ThemeContext";

const API = () => {
  const { darkMode } = useContext(ThemeContext);

  return (
    <div
      className={`min-h-screen w-full py-10 px-6 transition-all duration-300 ${
        darkMode ? "bg-gray-900 text-gray-100" : "bg-[#f5f7fa] text-[#222]"
      }`}
    >
      <div
        className={`w-full shadow-lg rounded-none sm:rounded-xl p-10 sm:p-12 border-t-4 ${
          darkMode ? "bg-gray-800 border-[#4db6ac]" : "bg-white border-[#1a5276]"
        }`}
      >
        {/* Main Title */}
        <h1 className="text-3xl sm:text-4xl font-bold text-center mb-6 text-[#1a5276] dark:text-[#4db6ac]">
          🌐 API (Application Programming Interface)
        </h1>

        {/* Definition */}
        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-3 text-[#0d47a1] dark:text-[#64b5f6]">
            📘 Definition
          </h2>
          <p className="text-lg mb-4">
            An{" "}
            <strong className="text-blue-600 dark:text-blue-300">
              API (Application Programming Interface)
            </strong>{" "}
            is a set of rules that allow different software applications to communicate with each other.
          </p>
          <p className="text-lg mb-8">
            APIs act as a bridge between{" "}
            <strong className="text-blue-600 dark:text-blue-300">client</strong> and{" "}
            <strong className="text-blue-600 dark:text-blue-300">server</strong>.
          </p>
        </section>

        <hr className="border-gray-300 dark:border-gray-700 my-8" />

        {/* Syntax */}
        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-3 text-[#0d47a1] dark:text-[#64b5f6]">
            🧩 Basic Fetch API Syntax
          </h2>
          <pre className="bg-gray-100 dark:bg-gray-700 border-l-4 border-[#1a5276] dark:border-blue-400 p-4 rounded-lg text-sm overflow-x-auto mb-6">
{`fetch('API_URL')
  .then(response => response.json())
  .then(data => console.log(data))
  .catch(error => console.error('Error:', error));`}
          </pre>
        </section>

        <hr className="border-gray-300 dark:border-gray-700 my-8" />

        {/* Types */}
        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-3 text-[#0d47a1] dark:text-[#64b5f6]">
            🧱 Types of APIs
          </h2>
          <ul className="list-disc list-inside ml-4 mb-6 text-lg space-y-2">
            <li>Browser APIs</li>
            <li>Third-Party APIs</li>
            <li>REST API</li>
            <li>Fetch API</li>
          </ul>
        </section>

        <hr className="border-gray-300 dark:border-gray-700 my-8" />

        {/* Browser APIs */}
        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-3 text-[#0d47a1] dark:text-[#64b5f6]">
            1️⃣ Browser APIs
          </h2>
          <p className="text-lg mb-4">
            Built into browsers to interact with features like{" "}
            <strong className="text-blue-600 dark:text-blue-300">DOM</strong>, location & storage.
          </p>

          {/* Geolocation */}
          <h3 className="text-xl font-semibold mt-4 mb-2 text-[#1a5276] dark:text-[#4db6ac]">
            📍 Example – Geolocation API
          </h3>
          <pre className="bg-gray-100 dark:bg-gray-700 border-l-4 border-[#1a5276] dark:border-blue-400 rounded-lg p-4 text-sm overflow-x-auto mb-6">
{`navigator.geolocation.getCurrentPosition(function(position) {
  console.log("Latitude:", position.coords.latitude);
  console.log("Longitude:", position.coords.longitude);
});`}
          </pre>

          {/* Local Storage */}
          <h3 className="text-xl font-semibold mt-4 mb-2 text-[#1a5276] dark:text-[#4db6ac]">
            💾 Example – Local Storage API
          </h3>
          <pre className="bg-gray-100 dark:bg-gray-700 border-l-4 border-[#1a5276] dark:border-blue-400 rounded-lg p-4 text-sm overflow-x-auto mb-6">
{`localStorage.setItem('username', 'Bhupendra');
console.log(localStorage.getItem('username'));`}
          </pre>
        </section>

        <hr className="border-gray-300 dark:border-gray-700 my-8" />

        {/* Third-Party APIs */}
        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-3 text-[#0d47a1] dark:text-[#64b5f6]">
            2️⃣ Third-Party APIs
          </h2>
          <p className="text-lg mb-4">
            Provided by companies like{" "}
            <strong className="text-blue-600 dark:text-blue-300">Google, YouTube, GitHub</strong>,
            etc.
          </p>

          {/* Weather */}
          <h3 className="text-xl font-semibold mt-4 mb-2 text-[#1a5276] dark:text-[#4db6ac]">
            🌦 Example – OpenWeather API
          </h3>
          <pre className="bg-gray-100 dark:bg-gray-700 border-l-4 rounded-lg p-4 text-sm overflow-x-auto mb-6 border-[#1a5276] dark:border-blue-400">
{`fetch('https://api.openweathermap.org/data/2.5/weather?q=Delhi&appid=YOUR_API_KEY')
  .then(response => response.json())
  .then(data => console.log(data));`}
          </pre>

          {/* GitHub */}
          <h3 className="text-xl font-semibold mt-4 mb-2 text-[#1a5276] dark:text-[#4db6ac]">
            🐙 Example – GitHub API
          </h3>
          <pre className="bg-gray-100 dark:bg-gray-700 border-l-4 rounded-lg p-4 text-sm overflow-x-auto mb-6 border-[#1a5276] dark:border-blue-400">
{`fetch('https://api.github.com/users/BhupendraSingh')
  .then(resp => resp.json())
  .then(data => console.log(data));`}
          </pre>
        </section>

        <hr className="border-gray-300 dark:border-gray-700 my-8" />

        {/* REST API */}
        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-3 text-[#0d47a1] dark:text-[#64b5f6]">
            3️⃣ REST API (CRUD Operations)
          </h2>
          <p className="text-lg mb-4">
            Uses HTTP methods:{" "}
            <strong className="text-blue-600 dark:text-blue-300">GET</strong>,{" "}
            <strong className="text-blue-600 dark:text-blue-300">POST</strong>,{" "}
            <strong className="text-blue-600 dark:text-blue-300">PUT</strong>,{" "}
            <strong className="text-blue-600 dark:text-blue-300">DELETE</strong>.
          </p>

          {[ "GET", "POST", "PUT", "DELETE" ].map((method, i) => (
            <div key={i}>
              <h3 className="text-xl font-semibold mt-4 mb-2 text-[#1a5276] dark:text-[#4db6ac]">
                🔹 {method} Request
              </h3>
              <pre className="bg-gray-100 dark:bg-gray-700 border-l-4 rounded-lg p-4 text-sm overflow-x-auto mb-6 border-[#1a5276] dark:border-blue-400">
{`// Example of ${method} request using fetch`}
              </pre>
            </div>
          ))}
        </section>

        <hr className="border-gray-300 dark:border-gray-700 my-8" />

        {/* Fetch API */}
        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-3 text-[#0d47a1] dark:text-[#64b5f6]">
            4️⃣ Fetch API
          </h2>
          <p className="text-lg mb-4">
            Modern interface to make HTTP requests.
          </p>

          {/* Simple Fetch */}
          <h3 className="text-xl font-semibold mt-4 mb-2 text-[#1a5276] dark:text-[#4db6ac]">
            🔹 Simple Fetch Example
          </h3>
          <pre className="bg-gray-100 dark:bg-gray-700 border-l-4 rounded-lg p-4 text-sm overflow-x-auto mb-6 border-[#1a5276] dark:border-blue-400">
{`fetch('https://api.github.com/users')
  .then(res => res.json())
  .then(users => console.log(users));`}
          </pre>

          {/* Async Await */}
          <h3 className="text-xl font-semibold mt-4 mb-2 text-[#1a5276] dark:text-[#4db6ac]">
            🔹 Fetch with Async/Await
          </h3>
          <pre className="bg-gray-100 dark:bg-gray-700 border-l-4 rounded-lg p-4 text-sm overflow-x-auto mb-6 border-[#1a5276] dark:border-blue-400">
{`async function getData() {
  const response = await fetch('https://api.github.com/users');
  const data = await response.json();
  console.log(data);
}
getData();`}
          </pre>
        </section>

        <hr className="border-gray-300 dark:border-gray-700 my-8" />

        {/* Conclusion */}
        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-3 text-[#0d47a1] dark:text-[#64b5f6]">
            🧠 Conclusion
          </h2>
          <p className="text-lg mb-6">
            APIs enable communication between client and server & allow data
            access from remote services.
          </p>
        </section>

        {/* Footer */}
        <footer className="text-center text-sm mt-10 text-gray-600 dark:text-gray-300">
          <p>
            <strong className="text-blue-600 dark:text-[#4db6ac]">Author:</strong> Bhupendra Singh
            <br />
            <strong className="text-blue-600 dark:text-[#4db6ac]">Upload Date:</strong> October 2025
          </p>
        </footer>
      </div>
    </div>
  );
};

export default API;
