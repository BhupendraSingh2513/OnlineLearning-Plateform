import React from "react";

const CSSFilterDemo = () => {
  return (
    <div className="min-h-screen w-full bg-gray-100 py-10 px-6">
      <h1 className="text-3xl font-bold text-center text-blue-700 mb-10">
        🎨 CSS Filter Effects – Demo
      </h1>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10 max-w-5xl mx-auto">

        <div className="text-center">
          <img src="https://picsum.photos/250" className="filter blur-sm mx-auto rounded" />
          <p className="mt-4 font-semibold">Blur</p>
        </div>

        <div className="text-center">
          <img src="https://picsum.photos/250" className="filter grayscale mx-auto rounded" />
          <p className="mt-4 font-semibold">Grayscale</p>
        </div>

        <div className="text-center">
          <img src="https://picsum.photos/250" className="filter brightness-150 mx-auto rounded" />
          <p className="mt-4 font-semibold">Brightness</p>
        </div>

        <div className="text-center">
          <img src="https://picsum.photos/250" className="filter contrast-150 mx-auto rounded" />
          <p className="mt-4 font-semibold">Contrast</p>
        </div>

        <div className="text-center">
          <img src="https://picsum.photos/250" className="filter hue-rotate-90 mx-auto rounded" />
          <p className="mt-4 font-semibold">Hue Rotate</p>
        </div>

        <div className="text-center">
          <img src="https://picsum.photos/250" className="filter saturate-200 mx-auto rounded" />
          <p className="mt-4 font-semibold">Saturate</p>
        </div>

      </div>
    </div>
  );
};

export default CSSFilterDemo;
