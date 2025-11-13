import React from "react";

const CSSTransitions = () => {
  return (
    <div className="min-h-screen w-full bg-[#f5f7fa] text-[#222] py-10 px-6">
      <div className="w-full bg-white shadow-lg rounded-none sm:rounded-xl p-10 sm:p-12 border-t-4 border-[#1a5276]">

        {/* Title */}
        <h1 className="text-3xl sm:text-4xl font-bold text-center text-[#1a5276] mb-8">
          🎞️ CSS Transitions — Smooth Hover Effects
        </h1>

        <p className="text-lg mb-4">
          CSS Transitions allow you to make smooth animations when a property changes —
          usually on <strong>:hover</strong>, <strong>:focus</strong>, or <strong>:active</strong>.
        </p>

        <hr className="border-gray-300 my-8" />

        {/* Basics */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🔹 What Is a CSS Transition?
        </h2>

        <p className="text-lg mb-4">
          A transition controls **how fast** and **how smoothly** a property changes.
        </p>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded-lg overflow-x-auto mb-8">
{`element {
  transition: all 0.3s ease;
}`}
        </pre>

        <ul className="list-disc list-inside ml-4 text-lg mb-6">
          <li><strong>transition-property</strong> — what to animate</li>
          <li><strong>transition-duration</strong> — animation time</li>
          <li><strong>transition-timing-function</strong> — speed curve</li>
          <li><strong>transition-delay</strong> — wait before starting</li>
        </ul>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded-lg overflow-x-auto mb-10">
{`button {
  transition: background-color 0.3s ease, transform 0.2s ease;
}`}
        </pre>

        <hr className="border-gray-300 my-8" />

        {/* Button Hover */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🔹 Smooth Button Hover Effect
        </h2>

        <p className="text-lg mb-4">
          Buttons look more interactive when background, scale, or shadow changes smoothly.
        </p>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded-lg mb-6 overflow-x-auto">
{`button {
  background: #4e73df;
  color: white;
  padding: 12px 25px;
  border-radius: 6px;
  transition: 0.3s ease;
}

button:hover {
  background: #2e59d9;
  transform: translateY(-3px);
  box-shadow: 0 6px 12px rgba(0,0,0,0.15);
}

button:active {
  transform: scale(0.96);
}`}
        </pre>

        {/* Live Buttons */}
        <div className="flex gap-6 mb-10">
          <button className="px-6 py-3 bg-[#4e73df] text-white rounded-lg font-semibold transition-all duration-300 hover:bg-[#2e59d9] hover:-translate-y-1 hover:shadow-lg active:scale-95">
            Hover Me
          </button>

          <button className="px-6 py-3 bg-[#1cc88a] text-white rounded-lg font-semibold transition-all duration-300 hover:bg-[#17a673] hover:-translate-y-1 hover:shadow-lg active:scale-95">
            Smooth Button
          </button>
        </div>

        <hr className="border-gray-300 my-8" />

        {/* Image Hover Zoom */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🔹 Smooth Image Zoom Hover Effect
        </h2>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded-lg mb-6 overflow-x-auto">
{`.img-box img {
  width: 100%;
  border-radius: 8px;
  transition: transform 0.4s ease;
}

.img-box img:hover {
  transform: scale(1.08);
}`}
        </pre>

        <div className="max-w-sm mx-auto mb-10">
          <div className="overflow-hidden rounded-lg shadow img-box">
            <img
              src="https://via.placeholder.com/400x250"
              className="transition-transform duration-500 hover:scale-110"
            />
          </div>
        </div>

        <hr className="border-gray-300 my-8" />

        {/* Card Hover */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🔹 Card Lift Hover Effect
        </h2>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded-lg mb-6 overflow-x-auto">
{`.card {
  padding: 20px;
  background: white;
  border-radius: 10px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
  transition: 0.3s ease;
}

.card:hover {
  transform: translateY(-10px);
  box-shadow: 0 15px 30px rgba(0,0,0,0.2);
}`}
        </pre>

        <div className="grid sm:grid-cols-3 gap-6 mb-10">
          {[1,2,3].map((n) => (
            <div
              key={n}
              className="bg-white p-6 rounded-xl shadow-md transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
            >
              <h3 className="text-xl font-semibold mb-2">Card {n}</h3>
              <p className="text-gray-600">Smooth hover animation using transitions.</p>
            </div>
          ))}
        </div>

        <hr className="border-gray-300 my-8" />

        {/* Transition Timing Function */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🔹 Timing Functions (ease, ease-in, ease-out)
        </h2>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded mb-6 overflow-x-auto">
{`transition-timing-function: ease;        /* smooth start + end */
transition-timing-function: ease-in;     /* slow start */
transition-timing-function: ease-out;    /* slow end */
transition-timing-function: ease-in-out; /* smooth both */
transition-timing-function: linear;      /* same speed */`}
        </pre>

        <div className="grid sm:grid-cols-3 gap-6 mb-10">
          <button className="px-5 py-2 bg-[#4e73df] text-white rounded transition ease-linear hover:bg-[#2e59d9]">
            Linear
          </button>
          <button className="px-5 py-2 bg-[#4e73df] text-white rounded transition ease-in hover:bg-[#2e59d9]">
            Ease-in
          </button>
          <button className="px-5 py-2 bg-[#4e73df] text-white rounded transition ease-out hover:bg-[#2e59d9]">
            Ease-out
          </button>
        </div>

        <hr className="border-gray-300 my-8" />

        {/* Summary */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          📋 Summary — CSS Transitions
        </h2>

        <ul className="list-disc list-inside ml-4 text-lg mb-6">
          <li>Use <code>transition</code> to animate property changes</li>
          <li>Hover effects look smoother with transitions</li>
          <li>Use <strong>transform</strong> (scale, translate) for performance</li>
          <li>Avoid animating heavy properties (width, height)</li>
          <li>Timing functions control the speed curve</li>
        </ul>

        {/* Footer */}
        <footer className="text-center text-gray-600 text-sm mt-10">
          <p>
            <strong className="text-blue-600">Author:</strong> Bhupendra Singh <br />
            <strong className="text-blue-600">Upload Date:</strong> January 2026
          </p>
        </footer>
      </div>
    </div>
  );
};

export default CSSTransitions;
