import React from "react";

const HigherOrderArrayMethods = () => {
  return (
    <div className="min-h-screen bg-[#f5f7fa] text-[#1f2937] py-10 px-6 leading-relaxed">

      {/* MAIN HEADING */}
      <h1 className="text-3xl sm:text-4xl font-bold text-center text-[#1d4ed8] border-b-2 border-blue-400 pb-2 mb-8">
        Higher Order Array Methods
      </h1>

      {/* SECTION 1 */}
      <section className="bg-white p-8 sm:p-10 my-8 rounded-xl shadow-lg">
        <h2 className="text-2xl font-semibold text-blue-700 mb-3">🔹 What are Higher Order Functions?</h2>

        <div className="bg-blue-100 p-4 border-l-4 border-blue-500 rounded mb-6">
          A <strong>Higher Order Function</strong> is a function that:
          <ul className="list-disc ml-6 mt-3 space-y-1">
            <li>Takes another function as an argument</li>
            <li>OR returns a function</li>
          </ul>
          Many JavaScript <strong>array methods</strong> are higher-order because they accept callback functions.
        </div>
      </section>

      {/* SECTION 2 */}
      <section className="bg-white p-8 sm:p-10 my-8 rounded-xl shadow-lg">
        <h2 className="text-2xl font-semibold text-blue-700 mb-3">
          🔹 Common Higher Order Array Methods
        </h2>

        <table className="w-full border border-gray-300 border-collapse mb-4">
          <thead>
            <tr className="bg-blue-50">
              <th className="border border-gray-300 p-2">Method</th>
              <th className="border border-gray-300 p-2">Description</th>
            </tr>
          </thead>

          <tbody>
            {[
              ["forEach()", "Executes a function once for each array element."],
              ["map()", "Creates a new array by applying a function to each element."],
              ["filter()", "Returns elements that pass a test condition."],
              ["reduce()", "Reduces the array to a single value."],
              ["find()", "Returns the first matching element."],
              ["some()", "Returns true if ANY element satisfies the condition."],
              ["every()", "Returns true if ALL elements satisfy the condition."],
              ["sort()", "Sorts the array (mutates original)."],
              ["flatMap()", "Maps and flattens by one level."]
            ].map(([method, desc], i) => (
              <tr key={i}>
                <td className="border border-gray-300 p-2">
                  <code className="bg-gray-100 px-1.5 py-0.5 rounded">{method}</code>
                </td>
                <td className="border border-gray-300 p-2">{desc}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      {/* METHODS SECTIONS */}
      {[
        [
          "1️⃣ forEach()",
          "Used to loop through each element in an array (does not return a new array).",
          `const numbers = [1, 2, 3, 4];
numbers.forEach(num => {
  console.log(num * 2);
});
// Output: 2, 4, 6, 8`
        ],
        [
          "2️⃣ map()",
          "Creates a new array by applying a function to each element.",
          `const numbers = [1, 2, 3];
const squares = numbers.map(num => num * num);
console.log(squares);
// Output: [1, 4, 9]`
        ],
        [
          "3️⃣ filter()",
          "Creates a new array with elements that satisfy a condition.",
          `const ages = [12, 25, 17, 30, 15];
const adults = ages.filter(age => age >= 18);
console.log(adults);
// Output: [25, 30]`
        ],
        [
          "4️⃣ reduce()",
          "Reduces all array elements to a single value.",
          `const numbers = [10, 20, 30];
const total = numbers.reduce((acc, curr) => acc + curr, 0);
console.log(total);
// Output: 60`
        ],
        [
          "5️⃣ find()",
          "Returns the first element that matches the condition.",
          `const numbers = [5, 12, 8, 130, 44];
const found = numbers.find(num => num > 10);
console.log(found);
// Output: 12`
        ],
        [
          "6️⃣ some()",
          "Checks if at least one element satisfies the condition.",
          `const numbers = [1, 3, 5, 7];
const hasEven = numbers.some(num => num % 2 === 0);
console.log(hasEven);
// Output: false`
        ],
        [
          "7️⃣ every()",
          "Checks if all elements satisfy the condition.",
          `const scores = [80, 90, 100];
const allPassed = scores.every(score => score >= 50);
console.log(allPassed);
// Output: true`
        ],
        [
          "8️⃣ sort()",
          "Sorts elements (modifies original array).",
          `const numbers = [40, 10, 100, 20];
numbers.sort((a, b) => a - b);
console.log(numbers);
// Output: [10, 20, 40, 100]`
        ],
        [
          "9️⃣ flatMap()",
          "Maps and flattens array results.",
          `const arr = [1, 2, 3];
const doubled = arr.flatMap(x => [x, x * 2]);
console.log(doubled);
// Output: [1, 2, 2, 4, 3, 6]`
        ]
      ].map(([title, desc, code], idx) => (
        <section key={idx} className="bg-white p-8 sm:p-10 my-8 rounded-xl shadow-lg">
          <h2 className="text-2xl font-semibold text-blue-700 mb-3">{title}</h2>
          <p className="text-lg mb-4">{desc}</p>

          <pre className="bg-slate-800 text-slate-200 p-4 rounded-lg overflow-x-auto">
            {code}
          </pre>
        </section>
      ))}

      {/* SUMMARY */}
      <section className="bg-white p-8 sm:p-10 my-8 rounded-xl shadow-lg">
        <h2 className="text-2xl font-semibold text-blue-700 mb-3">🧠 Summary</h2>

        <table className="w-full border border-gray-300 border-collapse">
          <thead>
            <tr className="bg-blue-50">
              <th className="border border-gray-300 p-2">Method</th>
              <th className="border border-gray-300 p-2">Returns New Array?</th>
              <th className="border border-gray-300 p-2">Purpose</th>
            </tr>
          </thead>

          <tbody>
            {[
              ["forEach()", "❌", "Iterate elements (no return)."],
              ["map()", "✅", "Transform elements."],
              ["filter()", "✅", "Filter elements."],
              ["reduce()", "❌", "Combine into one result."],
              ["find()", "❌", "Find first match."],
              ["some()", "❌", "Check if any matches."],
              ["every()", "❌", "Check if all match."],
              ["sort()", "❌", "Sort elements."],
              ["flatMap()", "✅", "Map + Flatten."]
            ].map(([method, returns, purpose], i) => (
              <tr key={i}>
                <td className="border border-gray-300 p-2">
                  <code className="bg-gray-200 px-1.5 py-0.5 rounded">{method}</code>
                </td>
                <td className="border border-gray-300 p-2">{returns}</td>
                <td className="border border-gray-300 p-2">{purpose}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      {/* FOOTER */}
      <footer className="text-center text-gray-600 text-sm mt-12">
        <p>
          🧠 Created by <b>Bhupendra Singh</b> | Higher Order Array Methods Notes
        </p>
      </footer>
    </div>
  );
};

export default HigherOrderArrayMethods;
