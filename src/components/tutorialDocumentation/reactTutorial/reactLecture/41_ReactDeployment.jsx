import React from "react";

function ReactDeployment() {
  return (
    <div className="w-full px-4 md:px-10 py-10">
      
      {/* Heading */}
      <h1 className="text-3xl md:text-4xl font-bold text-center text-blue-700 border-b-2 border-blue-400 pb-3 mb-10">
        🚀 React App Deployment (Definition, Importance, Netlify & Vercel)
      </h1>

      {/* Section 1 */}
      <section className="bg-white p-6 rounded-xl shadow mb-8">
        <h2 className="text-2xl font-semibold text-blue-600 mb-3">
          1️⃣ What is Deployment?
        </h2>

        <div className="bg-blue-100 border-l-4 border-blue-500 p-4 rounded mb-3">
          <b>Deployment</b> means making your React application available online so anyone
          can access it using a live URL.
        </div>

        <h3 className="text-xl font-semibold mb-2">🧠 In Simple Words:</h3>
        <p>
          React app works only on your local system while developing. Deployment hosts your
          app on a server so users anywhere can open it like:
          <code className="bg-gray-200 px-2 rounded ml-1">https://myapp.vercel.app</code>
        </p>

        <h3 className="text-xl font-semibold mt-3 mb-2">
          ⚙️ Deployment Process:
        </h3>

        <ul className="list-disc ml-6 space-y-1">
          <li>Optimizes code (<code>npm run build</code>)</li>
          <li>Bundles assets into <code>dist/</code></li>
          <li>Uploads to hosting platforms (Netlify/Vercel)</li>
        </ul>
      </section>

      {/* Section 2 */}
      <section className="bg-white p-6 rounded-xl shadow mb-8">
        <h2 className="text-2xl font-semibold text-blue-600 mb-3">
          2️⃣ Why Deployment is Important
        </h2>

        <div className="bg-blue-100 border-l-4 border-blue-500 p-4 rounded mb-3">
          Deployment transforms your local project into a live app accessible by anyone.
        </div>

        <table className="w-full border border-gray-300 text-left">
          <thead className="bg-blue-100">
            <tr>
              <th className="p-2 border">Reason</th>
              <th className="p-2 border">Explanation</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="p-2 border">🌐 Accessibility</td>
              <td className="p-2 border">Your app becomes available globally.</td>
            </tr>
            <tr>
              <td className="p-2 border">🚀 Performance</td>
              <td className="p-2 border">Optimized build ensures speed.</td>
            </tr>
            <tr>
              <td className="p-2 border">💼 Professionalism</td>
              <td className="p-2 border">Perfect for portfolios or clients.</td>
            </tr>
            <tr>
              <td className="p-2 border">🧠 Real Feedback</td>
              <td className="p-2 border">Users can test your app live.</td>
            </tr>
            <tr>
              <td className="p-2 border">🔄 Auto Updates</td>
              <td className="p-2 border">
                Hosting platforms redeploy changes automatically.
              </td>
            </tr>
          </tbody>
        </table>
      </section>

      {/* Section 3 */}
      <section className="bg-white p-6 rounded-xl shadow mb-8">
        <h2 className="text-2xl font-semibold text-blue-600 mb-3">
          3️⃣ Before Deployment (Preparation)
        </h2>

        <pre className="bg-slate-800 text-slate-200 p-4 rounded-lg mb-3 overflow-x-auto">
{`# Check your app locally
npm run dev

# Create production build
npm run build`}
        </pre>

        <div className="bg-blue-100 p-4 border-l-4 border-blue-500 rounded">
          <b>npm run build</b> creates a <code>dist/</code> folder ready for production.
        </div>
      </section>

      {/* Section 4 Netlify */}
      <section className="bg-white p-6 rounded-xl shadow mb-8">
        <h2 className="text-2xl font-semibold text-blue-600 mb-3">
          4️⃣ Deployment on Netlify 🌿
        </h2>

        <ol className="list-decimal ml-6 space-y-1">
          <li>Visit netlify.com</li>
          <li>Import Git repository</li>
          <li>Connect GitHub</li>
          <li>Select project</li>
          <li>Configure build settings:</li>
        </ol>

        <table className="w-full border mt-3">
          <thead className="bg-blue-100">
            <tr>
              <th className="p-2 border">Setting</th>
              <th className="p-2 border">Value</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="p-2 border">Build Command</td>
              <td className="p-2 border"><code>npm run build</code></td>
            </tr>
            <tr>
              <td className="p-2 border">Publish Directory</td>
              <td className="p-2 border"><code>dist</code></td>
            </tr>
          </tbody>
        </table>

        <pre className="bg-slate-800 text-slate-200 p-4 rounded-lg overflow-x-auto mt-4">
{`# Manual Deploy
npm run build
# Drag & drop 'dist' folder here:
https://app.netlify.com/drop`}
        </pre>

        <div className="bg-blue-100 p-4 border-l-4 border-blue-500 rounded mt-3">
          🎉 Your app will be live at  
          <code className="bg-gray-200 px-2 rounded ml-1">
            https://yourproject.netlify.app
          </code>
        </div>
      </section>

      {/* Section 5 Vercel */}
      <section className="bg-white p-6 rounded-xl shadow mb-8">
        <h2 className="text-2xl font-semibold text-blue-600 mb-3">
          5️⃣ Deployment on Vercel ⚡
        </h2>

        <ol className="list-decimal ml-6 space-y-1">
          <li>Visit vercel.com</li>
          <li>Import from GitHub</li>
          <li>Select project</li>
          <li>Choose framework: Vite</li>
          <li>Use these settings:</li>
        </ol>

        <table className="w-full border mt-3">
          <thead className="bg-blue-100">
            <tr>
              <th className="p-2 border">Setting</th>
              <th className="p-2 border">Value</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="p-2 border">Build Command</td>
              <td className="p-2 border"><code>npm run build</code></td>
            </tr>
            <tr>
              <td className="p-2 border">Output Directory</td>
              <td className="p-2 border"><code>dist</code></td>
            </tr>
          </tbody>
        </table>

        <pre className="bg-slate-800 text-slate-200 p-4 rounded-lg overflow-x-auto mt-4">
{`# Deploy via CLI
npm install -g vercel
vercel`}
        </pre>

        <div className="bg-blue-100 p-4 border-l-4 border-blue-500 rounded mt-3">
          Example URL → <code className="bg-gray-200 px-2 rounded">https://yourapp.vercel.app</code>
        </div>
      </section>

      {/* Section 6 vite config */}
      <section className="bg-white p-6 rounded-xl shadow mb-8">
        <h2 className="text-2xl font-semibold text-blue-600 mb-3">
          6️⃣ vite.config.js Fix
        </h2>

        <pre className="bg-slate-800 text-slate-200 p-4 rounded-lg overflow-x-auto">
{`// vite.config.js
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  base: "./", // Important for Netlify & Vercel
});`}
        </pre>
      </section>

      {/* Section 7 issues */}
      <section className="bg-white p-6 rounded-xl shadow mb-8">
        <h2 className="text-2xl font-semibold text-blue-600 mb-3">
          7️⃣ Common Deployment Issues
        </h2>

        <ul className="list-disc ml-6 space-y-1">
          <li>❌ Blank page → Add <code>base: "./"</code> in Vite config</li>
          <li>❌ 404 Refresh error → Add <code>_redirects</code> file</li>
        </ul>

        <pre className="bg-slate-800 text-slate-200 p-4 rounded-lg overflow-x-auto mt-3">
{`/*    /index.html   200`}
        </pre>
      </section>

      {/* Section 8 comparison */}
      <section className="bg-white p-6 rounded-xl shadow mb-8">
        <h2 className="text-2xl font-semibold text-blue-600 mb-3">
          8️⃣ Netlify vs Vercel Comparison
        </h2>

        <table className="w-full border text-left">
          <thead className="bg-blue-100">
            <tr>
              <th className="p-2 border">Feature</th>
              <th className="p-2 border">Netlify</th>
              <th className="p-2 border">Vercel</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="p-2 border">Ease of Setup</td>
              <td className="p-2 border">⭐⭐⭐</td>
              <td className="p-2 border">⭐⭐⭐⭐⭐</td>
            </tr>
            <tr>
              <td className="p-2 border">Free Hosting</td>
              <td className="p-2 border">Yes</td>
              <td className="p-2 border">Yes</td>
            </tr>
            <tr>
              <td className="p-2 border">Output Directory</td>
              <td className="p-2 border">dist</td>
              <td className="p-2 border">dist</td>
            </tr>
            <tr>
              <td className="p-2 border">Best For</td>
              <td className="p-2 border">Static Sites</td>
              <td className="p-2 border">React / Next.js</td>
            </tr>
          </tbody>
        </table>
      </section>

      {/* Section 9 recap */}
      <section className="bg-white p-6 rounded-xl shadow mb-8">
        <h2 className="text-2xl font-semibold text-blue-600 mb-3">9️⃣ Recap</h2>

        <ul className="list-disc ml-6 space-y-1">
          <li>Deployment = hosting your React app live</li>
          <li>Build using <code>npm run build</code></li>
          <li>Upload <code>dist/</code> to Netlify or Vercel</li>
          <li>Get live URL instantly</li>
        </ul>
      </section>

      <footer className="text-center text-gray-600 mt-10">
        🧠 Created by <b>Bhupendra Singh</b> | React Notes — Deployment
      </footer>
    </div>
  );
}

export default ReactDeployment;
