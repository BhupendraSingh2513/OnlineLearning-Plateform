import { useContext, useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Search, PlusCircle, MessageCircle, User, X } from "lucide-react";
import { ThemeContext } from "../../contexts/ThemeContext";
import Layout from "../../components/Layout";

export default function Forums() {
  const { darkMode } = useContext(ThemeContext);
  const [posts, setPosts] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [showModal, setShowModal] = useState(false);
  const [newPost, setNewPost] = useState({ title: "", content: "", category: "General" });

  // 🔹 Load posts from localStorage or use defaults
  useEffect(() => {
    const savedPosts = localStorage.getItem("forumPosts");
    if (savedPosts) {
      setPosts(JSON.parse(savedPosts));
    } else {
      const defaultPosts = [
        {
          id: 1,
          title: "How to optimize React performance?",
          author: "Aadi Singh",
          category: "Web Development",
          replies: 23,
          time: "2h ago",
          content:
            "I’m facing lag issues when rendering large lists in React. Any optimization tips?",
        },
        {
          id: 2,
          title: "Best practices for Machine Learning model deployment",
          author: "Dr. Mehta",
          category: "AI & ML",
          replies: 12,
          time: "5h ago",
          content:
            "How do you manage scalability and performance while deploying ML models?",
        },
        {
          id: 3,
          title: "UI/UX trends for 2025",
          author: "Rachel Kim",
          category: "Design",
          replies: 34,
          time: "1d ago",
          content:
            "Let’s discuss the latest color palettes and design systems for 2025.",
        },
        {
          id: 4,
          title: "Starting with Data Science — need guidance",
          author: "John Carter",
          category: "Data Science",
          replies: 8,
          time: "3d ago",
          content:
            "I’m new to data science. Which path and resources should I follow to get started?",
        },
      ];
      setPosts(defaultPosts);
      localStorage.setItem("forumPosts", JSON.stringify(defaultPosts));
    }
  }, []);

  // 🔹 Save posts to localStorage whenever posts change
  useEffect(() => {
    if (posts.length > 0) {
      localStorage.setItem("forumPosts", JSON.stringify(posts));
    }
  }, [posts]);

  // 🔹 Handle new post creation
  const handleCreatePost = () => {
    if (!newPost.title.trim() || !newPost.content.trim()) return;
    const post = {
      id: Date.now(),
      title: newPost.title,
      content: newPost.content,
      category: newPost.category,
      author: "You",
      replies: 0,
      time: "Just now",
    };
    setPosts([post, ...posts]);
    setNewPost({ title: "", content: "", category: "General" });
    setShowModal(false);
  };

  // 🔹 Filter logic
  const filteredPosts = posts.filter(
    (p) =>
      p.title.toLowerCase().includes(search.toLowerCase()) &&
      (category === "All" || p.category === category)
  );

  return (
    <>
      <div
        className={`min-h-screen p-6 transition-colors duration-300 ${
          darkMode ? "bg-gray-900 text-gray-100" : "bg-gray-50 text-gray-900"
        }`}
      >
        {/* Header Section */}
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-6 gap-4">
          <h2 className="text-3xl font-semibold">Community Forums</h2>

          <div className="flex flex-wrap items-center gap-3">
            {/* Search */}
            <div
              className={`flex items-center px-3 py-2 rounded-lg w-64 border ${
                darkMode
                  ? "bg-gray-800 border-gray-700"
                  : "bg-white border-gray-300"
              }`}
            >
              <Search size={18} className="text-gray-400 mr-2" />
              <input
                type="text"
                placeholder="Search discussions..."
                className="w-full outline-none bg-transparent text-sm"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            {/* Filter */}
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className={`rounded-lg px-3 py-2 text-sm border ${
                darkMode
                  ? "bg-gray-800 border-gray-700"
                  : "bg-white border-gray-300"
              }`}
            >
              <option>All</option>
              <option>Web Development</option>
              <option>Data Science</option>
              <option>AI & ML</option>
              <option>Design</option>
            </select>

            {/* Create Post */}
            <button
              onClick={() => setShowModal(true)}
              className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm"
            >
              <PlusCircle size={18} />
              New Discussion
            </button>
          </div>
        </div>

        {/* Modal for New Post */}
        {showModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              className={`p-6 rounded-2xl shadow-lg w-full max-w-md ${
                darkMode ? "bg-gray-800" : "bg-white"
              }`}
            >
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold">Create New Discussion</h3>
                <button onClick={() => setShowModal(false)}>
                  <X size={20} />
                </button>
              </div>
              <input
                type="text"
                placeholder="Title"
                className={`w-full p-2 mb-3 rounded-lg border ${
                  darkMode ? "bg-gray-700 border-gray-600" : "bg-gray-100 border-gray-300"
                }`}
                value={newPost.title}
                onChange={(e) => setNewPost({ ...newPost, title: e.target.value })}
              />
              <textarea
                rows="4"
                placeholder="Content"
                className={`w-full p-2 mb-3 rounded-lg border ${
                  darkMode ? "bg-gray-700 border-gray-600" : "bg-gray-100 border-gray-300"
                }`}
                value={newPost.content}
                onChange={(e) => setNewPost({ ...newPost, content: e.target.value })}
              />
              <select
                value={newPost.category}
                onChange={(e) => setNewPost({ ...newPost, category: e.target.value })}
                className={`w-full p-2 mb-4 rounded-lg border ${
                  darkMode ? "bg-gray-700 border-gray-600" : "bg-gray-100 border-gray-300"
                }`}
              >
                <option>General</option>
                <option>Web Development</option>
                <option>Data Science</option>
                <option>AI & ML</option>
                <option>Design</option>
              </select>
              <button
                onClick={handleCreatePost}
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded-lg"
              >
                Post Discussion
              </button>
            </motion.div>
          </div>
        )}

        {/* Forum Posts List */}
        {filteredPosts.length > 0 ? (
          <div className="grid gap-4">
            {filteredPosts.map((post) => (
              <motion.div
                key={post.id}
                whileHover={{ scale: 1.01 }}
                className={`rounded-2xl p-5 shadow-md border transition-colors ${
                  darkMode
                    ? "bg-gray-800 border-gray-700 hover:bg-gray-750"
                    : "bg-white border-gray-200 hover:bg-indigo-50"
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-2">
                  <h3 className="text-lg font-semibold text-indigo-600">
                    {post.title}
                  </h3>
                  <p className="text-sm text-gray-500">{post.time}</p>
                </div>
                <p className="text-sm mb-3 text-gray-500 dark:text-gray-400">
                  {post.content}
                </p>

                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2 text-gray-400">
                    <User size={16} /> {post.author}
                  </div>
                  <div className="flex items-center gap-2 text-gray-400">
                    <MessageCircle size={16} /> {post.replies} replies
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <p className="text-center text-gray-500 mt-10">
            No discussions found. Start a new one!
          </p>
        )}
      </div>
    </>
  );
}
