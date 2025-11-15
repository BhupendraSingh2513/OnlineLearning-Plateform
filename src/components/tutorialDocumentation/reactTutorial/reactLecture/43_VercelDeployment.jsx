import React from "react";

const VercelDeployment = () => {
  return (
    <div className="w-full px-4 md:px-10 lg:px-20 py-10 bg-gray-50">
      <h1 className="text-center text-3xl md:text-4xl font-bold text-blue-700 border-b-4 border-blue-500 pb-3">
        🚀 Deploy React (Vite) on Vercel — Step by Step
      </h1>

      {/* Section 1 */}
      <section className="bg-white p-6 my-6 rounded-xl shadow-md">
        <h2 className="text-2xl font-semibold text-blue-600 mb-2">1️⃣ Prerequisites</h2>
        <ul className="list-disc ml-6">
          <li>Node.js & npm installed</li>
          <li>React app created with Vite</li>
          <li>GitHub / GitLab / Bitbucket repo</li>
          <li>Vercel account</li>
        </ul>

        <div className="bg-blue-100 border-l-4 border-blue-500 p-3 mt-4 rounded">
          <pre className="bg-gray-900 text-gray-200 p-3 rounded">
{`npm install
npm run dev
npm run build   # creates /dist`}
          </pre>
        </div>
      </section>

      {/* Section 2 */}
      <section className="bg-white p-6 my-6 rounded-xl shadow-md">
        <h2 className="text-2xl font-semibold text-blue-600 mb-2">2️⃣ Push Your Project to Git</h2>

        <pre className="bg-gray-900 text-gray-200 p-3 rounded">
{`git init
git add .
git commit -m "Initial"
git branch -M main
git remote add origin https://github.com/yourname/my-app.git
git push -u origin main`}
        </pre>
      </section>

      {/* Section 3 */}
      <section className="bg-white p-6 my-6 rounded-xl shadow-md">
        <h2 className="text-2xl font-semibold text-blue-600 mb-3">3️⃣ Deploy via Vercel (Web UI)</h2>

        <ol className="list-decimal ml-6 space-y-2">
          <li>Open <b>vercel.com</b> → <b>Add New ▸ Project</b></li>
          <li>Import your Git repo</li>
          <li>Verify Vite Settings:</li>
        </ol>

        <table className="w-full border-collapse mt-3">
          <thead>
            <tr className="bg-blue-100">
              <th className="border p-2">Setting</th>
              <th className="border p-2">Value</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border p-2">Framework Preset</td>
              <td className="border p-2">Vite</td>
            </tr>
            <tr>
              <td className="border p-2">Build Command</td>
              <td className="border p-2">npm run build</td>
            </tr>
            <tr>
              <td className="border p-2">Output Directory</td>
              <td className="border p-2">dist</td>
            </tr>
          </tbody>
        </table>

        <div className="bg-blue-100 border-l-4 border-blue-500 p-3 mt-3 rounded">
          ✅ Every <b>git push</b> creates a new deployment automatically.
        </div>
      </section>

      {/* Section 4 */}
      <section className="bg-white p-6 my-6 rounded-xl shadow-md">
        <h2 className="text-2xl font-semibold text-blue-600 mb-2">4️⃣ Deploy via Vercel CLI (Optional)</h2>

        <pre className="bg-gray-900 text-gray-200 p-3 rounded">
{`npm install -g vercel
vercel
vercel --prod`}
        </pre>
      </section>

      {/* Section 5 */}
      <section className="bg-white p-6 my-6 rounded-xl shadow-md">
        <h2 className="text-2xl font-semibold text-blue-600 mb-2">5️⃣ SPA Routing (Avoid 404 on Refresh)</h2>
        <p>Add a <code>vercel.json</code> file:</p>

        <pre className="bg-gray-900 text-gray-200 p-3 rounded">
{`{
  "rewrites": [
    { "source": "/(.*)", "destination": "/" }
  ]
}`}
        </pre>
      </section>

      {/* Section 6 */}
      <section className="bg-white p-6 my-6 rounded-xl shadow-md">
        <h2 className="text-2xl font-semibold text-blue-600 mb-2">6️⃣ vite.config.js Notes</h2>

        <pre className="bg-gray-900 text-gray-200 p-3 rounded">
{`import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  // base: "/",  // default for Vercel
});`}
        </pre>
      </section>

      {/* Section 7 */}
      <section className="bg-white p-6 my-6 rounded-xl shadow-md">
        <h2 className="text-2xl font-semibold text-blue-600 mb-2">7️⃣ Environment Variables</h2>

        <pre className="bg-gray-900 text-gray-200 p-3 rounded">
{`# .env
VITE_API_URL=https://api.example.com

// usage
const url = import.meta.env.VITE_API_URL;`}
        </pre>
      </section>

      {/* Section 8 */}
      <section className="bg-white p-6 my-6 rounded-xl shadow-md">
        <h2 className="text-2xl font-semibold text-blue-600 mb-2">8️⃣ Custom Domain</h2>
        <ol className="list-decimal ml-6 space-y-2">
          <li>Go to Project → Settings → Domains</li>
          <li>Add your domain</li>
          <li>Update DNS records</li>
          <li>HTTPS auto-enabled</li>
        </ol>
      </section>

      {/* Section 9 */}
      <section className="bg-white p-6 my-6 rounded-xl shadow-md">
        <h2 className="text-2xl font-semibold text-blue-600 mb-2">9️⃣ Previews, Rollbacks & Logs</h2>

        <ul className="list-disc ml-6">
          <li>Preview Deploys for each branch</li>
          <li>One-click rollback</li>
          <li>Build/runtime logs available</li>
        </ul>
      </section>

      {/* Section 10 */}
      <section className="bg-white p-6 my-6 rounded-xl shadow-md">
        <h2 className="text-2xl font-semibold text-blue-600 mb-2">🔟 Quick Checklist</h2>
        <ul className="list-disc ml-6">
          <li>App builds locally: <code>npm run build</code></li>
          <li>Git repo pushed</li>
          <li>Vercel project configured</li>
          <li>Optional SPA rewrite</li>
          <li>Env vars with VITE_ prefix added</li>
          <li>Domain + HTTPS set</li>
        </ul>
      </section>

      <footer className="text-center mt-10 text-gray-600">
        🧠 Created by <b>Bhupendra Singh</b> | React Deployment — Vercel Notes
      </footer>
    </div>
  );
};

export default VercelDeployment;
