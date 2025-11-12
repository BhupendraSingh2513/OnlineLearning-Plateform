import React, { useEffect } from "react";

const DateTime = () => {
  useEffect(() => {
    let currentDate = new Date();
    console.log("Current Date and Time:", currentDate);

    let year = currentDate.getFullYear();
    let month = currentDate.getMonth() + 1;
    let day = currentDate.getDate();
    console.log(`Year: ${year}, Month: ${month}, Day: ${day}`);

    currentDate.setFullYear(2025);
    currentDate.setMonth(11);
    currentDate.setDate(25);
    console.log("Updated Date:", currentDate);

    let options = { year: "numeric", month: "long", day: "numeric" };
    console.log("Formatted Date:", currentDate.toLocaleDateString("en-US", options));

    let hours = currentDate.getHours();
    let minutes = currentDate.getMinutes();
    let seconds = currentDate.getSeconds();
    console.log(`Time: ${hours}:${minutes}:${seconds}`);
  }, []);

  return (
    <div className="min-h-screen w-full bg-[#f5f7fa] text-[#222] py-10 px-6">
      <div className="w-full bg-white shadow-lg rounded-none sm:rounded-xl p-10 sm:p-12 border-t-4 border-[#1a5276]">
        <h1 className="text-3xl sm:text-4xl font-bold text-center text-[#1a5276] mb-6">
          ⏰ Working with Date & Time in JavaScript
        </h1>

        <p className="text-lg mb-4">
          In JavaScript, the{" "}
          <strong className="text-blue-600">Date</strong> object is used to handle date and time.
          It allows developers to create, read, update, and format date/time values easily.
        </p>

        <hr className="border-gray-300 my-8" />

        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🔹 Creating a Date Object
        </h2>
        <p className="text-lg mb-4">
          You can create a new Date object using the{" "}
          <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">new Date()</code> 
          constructor. It returns the current date and time by default.
        </p>

        <pre className="bg-gray-100 p-4 rounded-lg text-red-600 text-base overflow-x-auto mb-6">
{`let currentDate = new Date();
console.log(currentDate); // Outputs current date and time`}
        </pre>

        <hr className="border-gray-300 my-8" />

        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🔹 Getting Date Components
        </h2>
        <p className="text-lg mb-4">
          You can extract individual parts of the date such as year, month, or day using methods
          like{" "}
          <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">
            getFullYear()
          </code>,{" "}
          <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">
            getMonth()
          </code>, and{" "}
          <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">
            getDate()
          </code>.
        </p>

        <pre className="bg-gray-100 p-4 rounded-lg text-red-600 text-base overflow-x-auto mb-6">
{`let year = currentDate.getFullYear();
let month = currentDate.getMonth() + 1;
let day = currentDate.getDate();
console.log(\`Year: \${year}, Month: \${month}, Day: \${day}\`);`}
        </pre>

        <hr className="border-gray-300 my-8" />

        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🔹 Setting Date Components
        </h2>
        <p className="text-lg mb-4">
          You can modify the existing date using setter methods such as{" "}
          <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">
            setFullYear()
          </code>,{" "}
          <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">
            setMonth()
          </code>, and{" "}
          <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">
            setDate()
          </code>.
        </p>

        <pre className="bg-gray-100 p-4 rounded-lg text-red-600 text-base overflow-x-auto mb-6">
{`currentDate.setFullYear(2025);
currentDate.setMonth(11);
currentDate.setDate(25);
console.log(currentDate); // Updated date: December 25, 2025`}
        </pre>

        <hr className="border-gray-300 my-8" />

        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🔹 Formatting Dates
        </h2>
        <p className="text-lg mb-4">
          You can format the date using{" "}
          <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">
            toLocaleDateString()
          </code> with custom options for year, month, and day.
        </p>

        <pre className="bg-gray-100 p-4 rounded-lg text-red-600 text-base overflow-x-auto mb-6">
{`let options = { year: 'numeric', month: 'long', day: 'numeric' };
console.log(currentDate.toLocaleDateString('en-US', options));
// Output: December 25, 2025`}
        </pre>

        <hr className="border-gray-300 my-8" />

        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🔹 Working with Time
        </h2>
        <p className="text-lg mb-4">
          JavaScript also lets you extract and modify time using{" "}
          <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">getHours()</code>,{" "}
          <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">getMinutes()</code>, and{" "}
          <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">getSeconds()</code>.
        </p>

        <pre className="bg-gray-100 p-4 rounded-lg text-red-600 text-base overflow-x-auto mb-6">
{`let hours = currentDate.getHours();
let minutes = currentDate.getMinutes();
let seconds = currentDate.getSeconds();
console.log(\`Time: \${hours}:\${minutes}:\${seconds}\`);`}
        </pre>

        <hr className="border-gray-300 my-8" />

        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🔹 Conclusion
        </h2>
        <p className="text-lg mb-8">
          The <strong className="text-blue-600">Date</strong> object in JavaScript is essential for
          working with <strong>time, scheduling, and timestamps</strong>. Understanding how to
          create, modify, and format dates will help you handle any time-based logic effectively.
        </p>

        <footer className="text-center text-gray-600 text-sm mt-10">
          <p>
            <strong className="text-blue-600">Author:</strong> Bhupendra Singh <br />
            <strong className="text-blue-600">Upload Date:</strong> November 2025
          </p>
        </footer>
      </div>
    </div>
  );
};

export default DateTime;
