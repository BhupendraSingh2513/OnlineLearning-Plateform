
import React from "react";

const Object1 = () => {
  return (
    <div className="min-h-screen w-full bg-[#f5f7fa] text-[#222] py-10 px-6">
      <div className="w-full bg-white shadow-lg rounded-none sm:rounded-xl p-10 sm:p-12 border-t-4 border-[#1a5276]">
        {/* Header */}
        <h1 className="text-3xl sm:text-4xl font-bold text-center text-[#1a5276] mb-6">
          🧠 JavaScript Object Overview
        </h1>

        <p className="text-lg mb-8">
          In JavaScript, <strong className="text-blue-600">objects</strong> are the
          foundation of most structures. They allow storing data as{" "}
          <strong className="text-blue-600">key-value pairs</strong>, making code
          cleaner, reusable, and more readable.
        </p>

        <hr className="border-gray-300 my-8" />

        {/* Main Content */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🔹 Understanding Objects in JavaScript
        </h2>

        <ol className="list-decimal list-inside text-lg mb-8 space-y-6">
          {/* Step 1 */}
          <li>
            <strong className="text-blue-600">Definition:</strong> Collection of
            key-value pairs where each key is unique.
          </li>

          {/* Step 2 */}
          <li>
            <strong className="text-blue-600">Declaration:</strong>
            <pre className="bg-gray-100 text-red-600 rounded-lg p-4 overflow-x-auto text-sm my-3">
              <code>{`const obj1 = { id:1, age:21, name:"Aadi" };`}</code>
            </pre>
            Or multiline:
            <pre className="bg-gray-100 text-red-600 rounded-lg p-4 overflow-x-auto text-sm mt-3">
              <code>{`const obj1 = {
  id:1,
  age:21,
  name:"Aadi"
};`}</code>
            </pre>
          </li>

          {/* Step 3 */}
          <li>
            <strong className="text-blue-600">Accessing Properties:</strong>
            <pre className="bg-gray-100 text-red-600 rounded-lg p-4 overflow-x-auto text-sm mt-3">
              <code>{`console.log(obj1.id);     // 1
console.log(obj1["name"]); // Aadi`}</code>
            </pre>
          </li>

          {/* Step 4 */}
          <li>
            <strong className="text-blue-600">Overwriting Values:</strong>
            <pre className="bg-gray-100 text-red-600 rounded-lg p-4 overflow-x-auto text-sm mt-3">
              <code>{`obj1.id = 2;
obj1.age = 22;
obj1.name = "Singh";`}</code>
            </pre>
          </li>

          {/* Step 5 */}
          <li>
            <strong className="text-blue-600">Object.freeze(object_name):</strong>{" "}
            Locks the object — prevents modification.
            <pre className="bg-gray-100 text-red-600 rounded-lg p-4 overflow-x-auto text-sm mt-3">
              <code>{`Object.freeze(obj1);
obj1.id = 5; // won't change`}</code>
            </pre>
          </li>

          {/* Step 6 */}
          <li>
            <strong className="text-blue-600">Object.keys(object_name):</strong>{" "}
            Returns all keys.
            <pre className="bg-gray-100 text-red-600 rounded-lg p-4 overflow-x-auto text-sm mt-3">
              <code>{`Object.keys(obj1); // ['id','age','name']`}</code>
            </pre>
          </li>

          {/* Step 7 */}
          <li>
            <strong className="text-blue-600">Object.values(object_name):</strong>{" "}
            Returns all values.
            <pre className="bg-gray-100 text-red-600 rounded-lg p-4 overflow-x-auto text-sm mt-3">
              <code>{`Object.values(obj1); // [1, 21, 'Aadi']`}</code>
            </pre>
          </li>

          {/* Step 8 */}
          <li>
            <strong className="text-blue-600">Object.entries(object_name):</strong>{" "}
            Returns key-value pairs.
            <pre className="bg-gray-100 text-red-600 rounded-lg p-4 overflow-x-auto text-sm mt-3">
              <code>{`Object.entries(obj1);
// [['id',1], ['age',21], ['name','Aadi']]`}</code>
            </pre>
          </li>

          {/* Step 9 */}
          <li>
            <strong className="text-blue-600">Spread Operator (...):</strong> Used
            for copying, merging, or updating objects.
            <ul className="list-disc list-inside mt-3 space-y-3">
              <li>
                Copy:
                <pre className="bg-gray-100 text-red-600 rounded-lg p-4 overflow-x-auto text-sm">
                  <code>{`const copy = {...obj1};`}</code>
                </pre>
              </li>
              <li>
                Merge:
                <pre className="bg-gray-100 text-red-600 rounded-lg p-4 overflow-x-auto text-sm">
                  <code>{`const merged = {...obj1, ...obj2};`}</code>
                </pre>
              </li>
              <li>
                Override:
                <pre className="bg-gray-100 text-red-600 rounded-lg p-4 overflow-x-auto text-sm">
                  <code>{`const updated = {...obj1, age:25};`}</code>
                </pre>
              </li>
              <li>
                Shallow Copy Example:
                <pre className="bg-gray-100 text-red-600 rounded-lg p-4 overflow-x-auto text-sm">
                  <code>{`const student = {
  name: "Raj",
  address: { city: "Mathura" }
};
const newStudent = {...student};
newStudent.address.city = "Delhi";`}</code>
                </pre>
              </li>
            </ul>
          </li>

          {/* Step 10 */}
          <li>
            <strong className="text-blue-600">Destructuring:</strong> Extracts
            values from objects.
            <pre className="bg-gray-100 text-red-600 rounded-lg p-4 overflow-x-auto text-sm mt-3">
              <code>{`const obj = { id:1, age:21, name:"Aadi" };
const { id, age, name } = obj;
console.log(name); // Aadi`}</code>
            </pre>
          </li>
        </ol>

        <hr className="border-gray-300 my-8" />

        {/* Practice Question */}
        <div className="bg-[#e6f0ff] border-l-4 border-[#0d47a1] rounded-xl p-5 mb-8">
          <h3 className="text-xl font-semibold text-[#0d47a1] mb-3">
            💡 Practice Question
          </h3>
          <p className="text-lg mb-3">
            Create a <strong className="text-blue-600">Symbol</strong>, attach it to
            an object, and access it.
          </p>
          <pre className="bg-gray-100 text-red-600 rounded-lg p-4 overflow-x-auto text-sm">
            <code>{`const symb = Symbol("key1");
const obj = {
  [symb]: "key1",
  id:1,
  age:23
};
console.log(obj[symb]); // key1`}</code>
          </pre>
        </div>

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

export default Object1;