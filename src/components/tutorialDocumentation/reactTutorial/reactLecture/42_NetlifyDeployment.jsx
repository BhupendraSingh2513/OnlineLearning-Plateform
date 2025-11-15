import React from "react";

export default function NetlifyDeployment() {
  return (
    <div className="w-full px-5 md:px-10 py-10 bg-gray-50 text-gray-800">

      <h1 className="text-3xl md:text-4xl font-bold text-center text-blue-700 border-b-2 border-blue-500 pb-3 mb-10">
        🌿 Deploy React (Vite) on Netlify — Step by Step
      </h1>

      {/* 1) Prerequisites */}
      <section className="bg-white p-6 rounded-xl shadow mb-8">
        <h2 className="text-2xl font-semibold text-blue-600 mb-2">1) Prerequisites</h2>

        <ul className="list-disc ml-6 space-y-1">
          <li>Node.js & npm installed</li>
          <li>React project created with Vite</li>
          <li>Netlify account (GitHub optional)</li>
        </ul>

        <pre className="bg-slate-900 text-slate-200 p-4 rounded mt-4 overflow-x-auto">{`
# Create a Vite + React app
npm create vite@latest my-app -- --template react
cd my-app
npm install
npm run dev
`}</pre>
      </section>

      {/* 2) Build */}
      <section className="bg-white p-6 rounded-xl shadow mb-8">
        <h2 className="text-2xl text-blue-600 font-semibold mb-2">2) Build Your App</h2>

        <div className="bg-cyan-50 border-l-4 border-cyan-500 p-4 rounded mb-3">
          This creates the optimized <code className="bg-gray-200 px-2 rounded">dist/</code> folder.
        </div>

        <pre className="bg-slate-900 text-slate-200 p-4 rounded">{`npm run build`}</pre>
      </section>

      {/* 3) Quick Method */}
      <section className="bg-white p-6 rounded-xl shadow mb-8">
        <h2 className="text-2xl text-blue-600 font-semibold mb-2">3) Quick Method A — Drag & Drop</h2>

        <ol className="list-decimal ml-6 space-y-1">
          <li>Run <code className="bg-gray-200 px-2 rounded">npm run build</code></li>
          <li>Open: <a className="text-blue-600 underline" href="https://app.netlify.com/drop" target="_blank">Netlify Drop</a></li>
          <li>Drag & drop the <code className="bg-gray-200 px-2 rounded">dist</code> folder</li>
          <li>Get live URL instantly 🎉</li>
        </ol>

        <div className="bg-blue-100 p-4 border-l-4 border-blue-500 rounded mt-3">
          Good for demos.  
          For automatic deployments → use Git method.
        </div>
      </section>

      {/* 4) Method B */}
      <section className="bg-white p-6 rounded-xl shadow mb-8">
        <h2 className="text-2xl text-blue-600 font-semibold mb-2">4) Recommended Method B — Git (CI/CD)</h2>

        <h3 className="font-semibold text-lg mb-2">Step B1 — Push to GitHub</h3>
        <pre className="bg-slate-900 text-slate-200 p-4 rounded">{`
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/<username>/<repo>.git
git push -u origin main
`}</pre>

        <h3 className="font-semibold text-lg mt-4 mb-2">Step B2 — Connect Netlify</h3>

        <ol className="list-decimal ml-6 space-y-1">
          <li>Open Netlify → Add new site → Import existing project</li>
          <li>Select GitHub repo</li>
          <li>Set build settings:</li>
        </ol>

        <table className="w-full border mt-3 text-left">
          <thead className="bg-blue-100">
            <tr>
              <th className="p-2 border">Setting</th>
              <th className="p-2 border">Value</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border p-2">Build command</td>
              <td className="border p-2"><code>npm run build</code></td>
            </tr>
            <tr>
              <td className="border p-2">Publish directory</td>
              <td className="border p-2"><code>dist</code></td>
            </tr>
          </tbody>
        </table>

        <div className="bg-blue-100 border-l-4 border-blue-500 p-4 rounded mt-3">
          Netlify auto-deploys on every push to <code className="bg-gray-200 px-2 rounded">main</code>.
        </div>
      </section>

      {/* SPA 404 Fix */}
      <section className="bg-white p-6 rounded-xl shadow mb-8">
        <h2 className="text-2xl text-blue-600 font-semibold mb-2">
          5) Single Page App (React Router) — Fix 404
        </h2>

        <div className="bg-blue-100 p-4 border-l-4 border-blue-500 rounded mb-3">
          Prevent 404 on refresh by adding redirect.
        </div>

        <ol className="list-decimal ml-6 space-y-1">
          <li>Create <code className="bg-gray-200 px-2 rounded">public/_redirects</code></li>
          <li>Add this:</li>
        </ol>

        <pre className="bg-slate-900 text-slate-200 p-4 rounded">{`/*    /index.html   200`}</pre>
      </section>

      {/* vite.config.js */}
      <section className="bg-white p-6 rounded-xl shadow mb-8">
        <h2 className="text-2xl text-blue-600 font-semibold mb-2">6) vite.config.js Fix</h2>

        <div className="bg-blue-100 border-l-4 border-blue-500 p-4 rounded mb-3">
          Only needed if blank page appears due to asset paths.
        </div>

        <pre className="bg-slate-900 text-slate-200 p-4 rounded">{`
// vite.config.js
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  // base: "./", // uncomment if assets fail to load
});
`}</pre>
      </section>

      {/* environment variables */}
      <section className="bg-white p-6 rounded-xl shadow mb-8">
        <h2 className="text-2xl font-semibold text-blue-600 mb-2">7) Environment Variables</h2>

        <ol className="list-decimal ml-6 space-y-1">
          <li>Create <code className="bg-gray-200 px-2 rounded">.env</code></li>
        </ol>

        <pre className="bg-slate-900 text-slate-200 p-4 rounded">{`
# .env
VITE_API_URL=https://api.example.com
`}</pre>

        <ol className="list-decimal ml-6 mt-2 space-y-1" start={2}>
          <li>Go to Netlify → Environment variables → Add same key</li>
          <li>Redeploy</li>
        </ol>
      </section>

      {/* domain */}
      <section className="bg-white p-6 rounded-xl shadow mb-8">
        <h2 className="text-2xl font-semibold text-blue-600 mb-2">
          8) Custom Domain + HTTPS
        </h2>

        <ol className="list-decimal ml-6 space-y-1">
          <li>Open Netlify → Domain management</li>
          <li>Add your domain</li>
          <li>Update DNS records</li>
          <li>Enable automatic HTTPS</li>
        </ol>
      </section>

      {/* issues */}
      <section className="bg-white p-6 rounded-xl shadow mb-8">
        <h2 className="text-2xl text-blue-600 font-semibold mb-2">9) Common Issues & Fixes</h2>

        <table className="w-full border text-left">
          <thead className="bg-blue-100">
            <tr>
              <th className="border p-2">Problem</th>
              <th className="border p-2">Solution</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border p-2">Blank page</td>
              <td className="border p-2">
                Use <code className="bg-gray-200 px-2 rounded">base: "./"</code>
              </td>
            </tr>
            <tr>
              <td className="border p-2">404 refresh error</td>
              <td className="border p-2">
                Add <code className="bg-gray-200 px-2 rounded">_redirects</code> file
              </td>
            </tr>
            <tr>
              <td className="border p-2">Env var undefined</td>
              <td className="border p-2">
                Must start with <code className="bg-gray-200 px-2 rounded">VITE_</code>
              </td>
            </tr>
            <tr>
              <td className="border p-2">Build fails</td>
              <td className="border p-2">
                Check Node version & run <code className="bg-gray-200 px-2 rounded">npm run build</code>
              </td>
            </tr>
          </tbody>
        </table>
      </section>

      {/* Recap */}
      <section className="bg-white p-6 rounded-xl shadow mb-8">
        <h2 className="text-2xl text-blue-600 font-semibold mb-2">10) Quick Recap</h2>

        <ul className="list-disc ml-6 space-y-1">
          <li>Build → <code className="bg-gray-200 px-2 rounded">npm run build</code></li>
          <li>Drag–drop or deploy via Git</li>
          <li>Fix 404 using <code>_redirects</code></li>
          <li>Set environment variables in Netlify</li>
        </ul>
      </section>

      <footer className="text-center text-gray-600">
        🧠 Created by <b>Bhupendra Singh</b> | React Notes — Netlify Deployment
      </footer>

    </div>
  );
}
