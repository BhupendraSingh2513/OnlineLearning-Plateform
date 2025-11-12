import React from "react";

const Project2SimpleBlog = () => {
  return (
    <div className="min-h-screen w-full bg-[#f5f7fa] text-[#222] py-10 px-4 sm:px-8">
      <div className="w-full bg-white shadow-lg rounded-none p-8 sm:p-10 border-t-4 border-[#1a5276]">
        {/* Title */}
        <h1 className="text-4xl font-bold text-center text-[#1a5276] mb-8">
          📝 Project — Simple Blog Page (HTML)
        </h1>

        {/* Introduction */}
        <p className="text-lg mb-4">
          In this project, we’ll create a **simple blog page** using only
          <strong className="text-blue-600"> HTML5</strong> semantic tags. This
          page will include a header, navigation bar, blog posts, and a footer.
        </p>

        <p className="text-lg mb-6">
          This project helps you understand page structure, semantic tags, and
          layout organization — all essential for web development.
        </p>

        <hr className="border-gray-300 my-8" />

        {/* Page Structure */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🔹 Structure of the Blog Page
        </h2>
        <ul className="list-disc list-inside ml-4 mb-6 text-lg">
          <li><strong>&lt;header&gt;</strong> — Contains the blog title and navigation links.</li>
          <li><strong>&lt;main&gt;</strong> — Holds the main blog posts.</li>
          <li><strong>&lt;article&gt;</strong> — Each individual blog post.</li>
          <li><strong>&lt;aside&gt;</strong> — Sidebar with recent posts or categories.</li>
          <li><strong>&lt;footer&gt;</strong> — Copyright and contact info.</li>
        </ul>

        <hr className="border-gray-300 my-8" />

        {/* Example Code */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🔹 Example HTML Code
        </h2>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded-lg mb-6 overflow-x-auto">
{`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>My Simple Blog</title>
</head>
<body>

  <!-- Header Section -->
  <header>
    <h1>My Simple Blog</h1>
    <nav>
      <a href="#">Home</a> |
      <a href="#">About</a> |
      <a href="#">Contact</a>
    </nav>
  </header>

  <!-- Main Section -->
  <main>
    <article>
      <h2>My First Blog Post</h2>
      <p><em>Posted on November 12, 2025 by Bhupendra Singh</em></p>
      <p>Welcome to my first blog post! In this article, I will share my journey of learning HTML and how it helped me build my first website.</p>
    </article>

    <article>
      <h2>Learning Web Development</h2>
      <p><em>Posted on November 10, 2025</em></p>
      <p>Web development is fun and creative. You can design, code, and share your ideas with the world through web pages!</p>
    </article>
  </main>

  <!-- Sidebar -->
  <aside>
    <h3>About Me</h3>
    <p>Hello! I'm Bhupendra Singh, a web developer and student. I love coding and sharing knowledge.</p>
  </aside>

  <!-- Footer -->
  <footer>
    <p>© 2025 My Simple Blog | Designed by Bhupendra Singh</p>
  </footer>

</body>
</html>`}
        </pre>

        <hr className="border-gray-300 my-8" />

        {/* Visual Layout Demo */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🔹 Blog Page Layout Preview
        </h2>

        <div className="bg-[#eef5ff] border border-[#1a5276] p-6 rounded-lg mb-8">
          <header className="bg-[#1a5276] text-white p-3 rounded mb-3 text-center">
            <h2 className="text-xl font-semibold">My Simple Blog</h2>
            <p>Home | About | Contact</p>
          </header>

          <main className="bg-green-50 border border-green-300 rounded p-3 mb-3">
            <article className="bg-white shadow p-3 rounded mb-3">
              <h3 className="text-[#1a5276] font-semibold">My First Blog Post</h3>
              <p className="text-sm text-gray-600 mb-2">Posted by Bhupendra Singh</p>
              <p>
                Welcome to my first blog post! In this article, I will share my
                journey of learning HTML.
              </p>
            </article>

            <article className="bg-white shadow p-3 rounded">
              <h3 className="text-[#1a5276] font-semibold">Learning Web Development</h3>
              <p className="text-sm text-gray-600 mb-2">Posted on November 10, 2025</p>
              <p>
                Web development is fun and creative. You can share your ideas
                with the world through web pages!
              </p>
            </article>
          </main>

          <aside className="bg-yellow-50 border border-yellow-300 rounded p-3 mb-3">
            <h4 className="text-[#0d47a1] font-semibold">About Me</h4>
            <p>I'm Bhupendra Singh, a web developer passionate about coding.</p>
          </aside>

          <footer className="bg-gray-200 p-2 text-center rounded text-gray-700">
            © 2025 My Simple Blog
          </footer>
        </div>

        <hr className="border-gray-300 my-8" />

        {/* Explanation Section */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🔹 Explanation
        </h2>
        <ul className="list-disc list-inside ml-4 mb-6 text-lg">
          <li><strong>&lt;header&gt;</strong> defines the top of the blog page.</li>
          <li><strong>&lt;nav&gt;</strong> contains links for navigation.</li>
          <li><strong>&lt;main&gt;</strong> wraps all blog content.</li>
          <li><strong>&lt;article&gt;</strong> defines each blog post.</li>
          <li><strong>&lt;aside&gt;</strong> provides extra information like author bio.</li>
          <li><strong>&lt;footer&gt;</strong> is for copyright and credits.</li>
        </ul>

        <hr className="border-gray-300 my-8" />

        {/* Table Summary */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">📊 Tags Used</h2>
        <table className="w-full border-collapse border border-gray-300 text-center text-sm sm:text-base mb-8">
          <thead className="bg-[#1a5276] text-white">
            <tr>
              <th className="border border-gray-300 p-2">Tag</th>
              <th className="border border-gray-300 p-2">Purpose</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border p-2">&lt;header&gt;</td>
              <td className="border p-2">Defines blog title and navigation area</td>
            </tr>
            <tr>
              <td className="border p-2">&lt;main&gt;</td>
              <td className="border p-2">Holds the main blog posts</td>
            </tr>
            <tr>
              <td className="border p-2">&lt;article&gt;</td>
              <td className="border p-2">Each independent blog post</td>
            </tr>
            <tr>
              <td className="border p-2">&lt;aside&gt;</td>
              <td className="border p-2">Displays sidebar content or author info</td>
            </tr>
            <tr>
              <td className="border p-2">&lt;footer&gt;</td>
              <td className="border p-2">Contains footer text and credits</td>
            </tr>
          </tbody>
        </table>

        <hr className="border-gray-300 my-8" />

        {/* Summary */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">📋 Summary</h2>
        <ul className="list-disc list-inside ml-4 mb-6 text-lg">
          <li>A simple blog can be made using only HTML structure.</li>
          <li>Use semantic tags to organize content logically.</li>
          <li>Later, CSS can be added for styling and layout.</li>
          <li>This project is perfect for HTML beginners.</li>
        </ul>

        {/* Footer */}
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

export default Project2SimpleBlog;
