import React, { useContext } from "react";
import { ThemeContext } from "../../../../contexts/ThemeContext";

const Object1 = () => {
  const { darkMode } = useContext(ThemeContext);

  return (
    <div
      className={`min-h-screen w-full py-10 px-6 transition-all duration-300 ${
        darkMode ? "bg-gray-900 text-gray-100" : "bg-[#f5f7fa] text-[#222]"
      }`}
    >
      <div
        className={`w-full shadow-lg rounded-none sm:rounded-xl p-10 sm:p-12 border-t-4 transition-all duration-300 ${
          darkMode ? "bg-gray-800 border-blue-400" : "bg-white border-[#1a5276]"
        }`}
      >
        {/* Header */}
        <h1
          className={`text-3xl sm:text-4xl font-bold text-center mb-6 ${
            darkMode ? "text-blue-300" : "text-[#1a5276]"
          }`}
        >
          🧠 JavaScript Object Overview
        </h1>

        <p
          className={`text-lg mb-8 ${
            darkMode ? "text-gray-300" : "text-[#222]"
          }`}
        >
          In JavaScript,{" "}
          <strong className={darkMode ? "text-blue-300" : "text-blue-600"}>
            objects
          </strong>{" "}
          are the foundation of most structures. They allow storing data as{" "}
          <strong className={darkMode ? "text-blue-300" : "text-blue-600"}>
            key-value pairs
          </strong>
          , making code cleaner, reusable, and more readable.
        </p>

        <hr className={`${darkMode ? "border-gray-600" : "border-gray-300"} my-8`} />

        {/* Main Content */}
        <h2
          className={`text-2xl font-semibold mb-3 ${
            darkMode ? "text-blue-300" : "text-[#0d47a1]"
          }`}
        >
          🔹 Understanding Objects in JavaScript
        </h2>

        <ol className="list-decimal list-inside text-lg mb-8 space-y-6">
          {/* Step 1 */}
          <li>
            <strong className={darkMode ? "text-blue-300" : "text-blue-600"}>
              Definition:
            </strong>{" "}
            Collection of key-value pairs where each key is unique.
          </li>

          {/* Step 2 */}
          <li>
            <strong className={darkMode ? "text-blue-300" : "text-blue-600"}>
              Declaration:
            </strong>
            <pre
              className={`rounded-lg p-4 overflow-x-auto text-sm my-3 ${
                darkMode ? "bg-gray-900 text-gray-100" : "bg-gray-100 text-red-600"
              }`}
            >
{`const obj1 = { id:1, age:21, name:"Aadi" };`}
            </pre>
            Or multiline:
            <pre
              className={`rounded-lg p-4 overflow-x-auto text-sm mt-3 ${
                darkMode ? "bg-gray-900 text-gray-100" : "bg-gray-100 text-red-600"
              }`}
            >
{`const obj1 = {
  id:1,
  age:21,
  name:"Aadi"
};`}
            </pre>
          </li>

          {/* Step 3 */}
          <li>
            <strong className={darkMode ? "text-blue-300" : "text-blue-600"}>
              Accessing Properties:
            </strong>
            <pre
              className={`rounded-lg p-4 overflow-x-auto text-sm mt-3 ${
                darkMode ? "bg-gray-900 text-gray-100" : "bg-gray-100 text-red-600"
              }`}
            >
{`console.log(obj1.id);     // 1
console.log(obj1["name"]); // Aadi`}
            </pre>
          </li>

          {/* Step 4 */}
          <li>
            <strong className={darkMode ? "text-blue-300" : "text-blue-600"}>
              Overwriting Values:
            </strong>
            <pre
              className={`rounded-lg p-4 overflow-x-auto text-sm mt-3 ${
                darkMode ? "bg-gray-900 text-gray-100" : "bg-gray-100 text-red-600"
              }`}
            >
{`obj1.id = 2;
obj1.age = 22;
obj1.name = "Singh";`}
            </pre>
          </li>

          {/* Step 5 */}
          <li>
            <strong className={darkMode ? "text-blue-300" : "text-blue-600"}>
              Object.freeze(object_name):
            </strong>{" "}
            Locks the object — prevents modification.
            <pre
              className={`rounded-lg p-4 overflow-x-auto text-sm mt-3 ${
                darkMode ? "bg-gray-900 text-gray-100" : "bg-gray-100 text-red-600"
              }`}
            >
{`Object.freeze(obj1);
obj1.id = 5; // won't change`}
            </pre>
          </li>

          {/* Step 6 */}
          <li>
            <strong className={darkMode ? "text-blue-300" : "text-blue-600"}>
              Object.keys(object_name):
            </strong>{" "}
            Returns all keys.
            <pre
              className={`rounded-lg p-4 overflow-x-auto text-sm mt-3 ${
                darkMode ? "bg-gray-900 text-gray-100" : "bg-gray-100 text-red-600"
              }`}
            >
{`Object.keys(obj1); // ['id','age','name']`}
            </pre>
          </li>

          {/* Step 7 */}
          <li>
            <strong className={darkMode ? "text-blue-300" : "text-blue-600"}>
              Object.values(object_name):
            </strong>{" "}
            Returns all values.
            <pre
              className={`rounded-lg p-4 overflow-x-auto text-sm mt-3 ${
                darkMode ? "bg-gray-900 text-gray-100" : "bg-gray-100 text-red-600"
              }`}
            >
{`Object.values(obj1); // [1, 21, 'Aadi']`}
            </pre>
          </li>

          {/* Step 8 */}
          <li>
            <strong className={darkMode ? "text-blue-300" : "text-blue-600"}>
              Object.entries(object_name):
            </strong>{" "}
            Returns key-value pairs.
            <pre
              className={`rounded-lg p-4 overflow-x-auto text-sm mt-3 ${
                darkMode ? "bg-gray-900 text-gray-100" : "bg-gray-100 text-red-600"
              }`}
            >
{`Object.entries(obj1);
// [['id',1], ['age',21], ['name','Aadi']]`}
            </pre>
          </li>

          {/* Step 9 */}
          <li>
            <strong className={darkMode ? "text-blue-300" : "text-blue-600"}>
              Spread Operator (...):
            </strong>{" "}
            Used for copying, merging, or updating objects.
            <ul className="list-disc list-inside mt-3 space-y-3">
              <li>
                Copy:
                <pre
                  className={`rounded-lg p-4 overflow-x-auto text-sm ${
                    darkMode ? "bg-gray-900 text-gray-100" : "bg-gray-100 text-red-600"
                  }`}
                >
{`const copy = {...obj1};`}
                </pre>
              </li>
              <li>
                Merge:
                <pre
                  className={`rounded-lg p-4 overflow-x-auto text-sm ${
                    darkMode ? "bg-gray-900 text-gray-100" : "bg-gray-100 text-red-600"
                  }`}
                >
{`const merged = {...obj1, ...obj2};`}
                </pre>
              </li>
              <li>
                Override:
                <pre
                  className={`rounded-lg p-4 overflow-x-auto text-sm ${
                    darkMode ? "bg-gray-900 text-gray-100" : "bg-gray-100 text-red-600"
                  }`}
                >
{`const updated = {...obj1, age:25};`}
                </pre>
              </li>
              <li>
                Shallow Copy Example:
                <pre
                  className={`rounded-lg p-4 overflow-x-auto text-sm ${
                    darkMode ? "bg-gray-900 text-gray-100" : "bg-gray-100 text-red-600"
                  }`}
                >
{`const student = {
  name: "Raj",
  address: { city: "Mathura" }
};
const newStudent = {...student};
newStudent.address.city = "Delhi";`}
                </pre>
              </li>
            </ul>
          </li>

          {/* Step 10 */}
          <li>
            <strong className={darkMode ? "text-blue-300" : "text-blue-600"}>
              Destructuring:
            </strong>{" "}
            Extracts values from objects.
            <pre
              className={`rounded-lg p-4 overflow-x-auto text-sm mt-3 ${
                darkMode ? "bg-gray-900 text-gray-100" : "bg-gray-100 text-red-600"
              }`}
            >
{`const obj = { id:1, age:21, name:"Aadi" };
const { id, age, name } = obj;
console.log(name); // Aadi`}
            </pre>
          </li>
        </ol>

        <hr className={`${darkMode ? "border-gray-600" : "border-gray-300"} my-8`} />

        {/* Practice Question */}
        <div
          className={`rounded-xl p-5 mb-8 border-l-4 ${
            darkMode
              ? "bg-gray-700 border-blue-400"
              : "bg-[#e6f0ff] border-[#0d47a1]"
          }`}
        >
          <h3
            className={`text-xl font-semibold mb-3 ${
              darkMode ? "text-blue-200" : "text-[#0d47a1]"
            }`}
          >
            💡 Practice Question
          </h3>
          <p className={`text-lg mb-3 ${darkMode ? "text-gray-300" : "text-[#222]"}`}>
            Create a{" "}
            <strong className={darkMode ? "text-blue-300" : "text-blue-600"}>
              Symbol
            </strong>
            , attach it to an object, and access it.
          </p>
          <pre
            className={`rounded-lg p-4 overflow-x-auto text-sm ${
              darkMode ? "bg-gray-900 text-gray-100" : "bg-gray-100 text-red-600"
            }`}
          >
{`const symb = Symbol("key1");
const obj = {
  [symb]: "key1",
  id:1,
  age:23
};
console.log(obj[symb]); // key1`}
          </pre>
        </div>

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
            Bhupendra Singh <br />
            <strong className={darkMode ? "text-blue-300" : "text-blue-600"}>
              Upload Date:
            </strong>{" "}
            October 2025
          </p>
        </footer>

      </div>
    </div>
  );
};

export default Object1;
