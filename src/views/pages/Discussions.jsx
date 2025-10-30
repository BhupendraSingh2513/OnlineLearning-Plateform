import { useState, useContext, useEffect } from "react";
import { motion } from "framer-motion";
import { Send, ThumbsUp, MessageSquare, User } from "lucide-react";
import { ThemeContext } from "../../contexts/ThemeContext";
import Layout from "../../components/Layout";

export default function Discussions() {
  const { darkMode } = useContext(ThemeContext);
  const [posts, setPosts] = useState([]);
  const [newPost, setNewPost] = useState("");
  const [commentText, setCommentText] = useState("");

  // 🔹 Load posts from localStorage or use defaults
  useEffect(() => {
    const savedPosts = localStorage.getItem("discussionPosts");
    if (savedPosts) {
      setPosts(JSON.parse(savedPosts));
    } else {
      const defaultPosts = [
        {
          id: 1,
          author: "Aadi Singh",
          content:
            "Can anyone explain the difference between supervised and unsupervised learning in simple terms?",
          tags: ["Machine Learning", "AI"],
          likes: 12,
          comments: [
            { id: 1, user: "Ravi Kumar", text: "Supervised uses labeled data, unsupervised doesn’t!" },
          ],
        },
        {
          id: 2,
          author: "Priya Mehta",
          content:
            "What are the best resources to learn full-stack development in 2025?",
          tags: ["Web Dev", "Career"],
          likes: 7,
          comments: [],
        },
      ];
      setPosts(defaultPosts);
      localStorage.setItem("discussionPosts", JSON.stringify(defaultPosts));
    }
  }, []);

  // 🔹 Save posts to localStorage whenever posts change
  useEffect(() => {
    if (posts.length > 0) {
      localStorage.setItem("discussionPosts", JSON.stringify(posts));
    }
  }, [posts]);

  // 🔹 Add new post
  const handlePost = () => {
    if (!newPost.trim()) return;
    setPosts([
      {
        id: Date.now(),
        author: "You",
        content: newPost,
        tags: ["General"],
        likes: 0,
        comments: [],
      },
      ...posts,
    ]);
    setNewPost("");
  };

  // 🔹 Add comment to a post
  const handleComment = (postId) => {
    if (!commentText.trim()) return;
    setPosts(
      posts.map((p) =>
        p.id === postId
          ? {
              ...p,
              comments: [
                ...p.comments,
                { id: Date.now(), user: "You", text: commentText },
              ],
            }
          : p
      )
    );
    setCommentText("");
  };

  // 🔹 Like post
  const handleLike = (postId) => {
    setPosts(
      posts.map((p) =>
        p.id === postId ? { ...p, likes: p.likes + 1 } : p
      )
    );
  };

  return (
    <>
      <div
        className={`min-h-screen transition-colors duration-300 ${
          darkMode ? "bg-gray-900 text-gray-100" : "bg-gray-50 text-gray-900"
        }`}
      >
        <div className="max-w-4xl mx-auto p-6">
          <h2 className="text-3xl font-semibold mb-6">Community Discussions</h2>

          {/* 🔹 Create New Post */}
          <motion.div
            whileHover={{ scale: 1.01 }}
            className={`p-5 rounded-2xl shadow-md border mb-6 ${
              darkMode ? "bg-gray-800 border-gray-700" : "bg-white border-gray-200"
            }`}
          >
            <textarea
              rows="3"
              placeholder="Start a new discussion..."
              className={`w-full resize-none rounded-lg px-4 py-2 border outline-none text-sm ${
                darkMode
                  ? "bg-gray-700 border-gray-600 text-gray-100"
                  : "bg-gray-100 border-gray-300 text-gray-900"
              }`}
              value={newPost}
              onChange={(e) => setNewPost(e.target.value)}
            ></textarea>

            <button
              onClick={handlePost}
              className="mt-3 bg-indigo-500 hover:bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm flex items-center gap-2"
            >
              <Send size={16} />
              Post
            </button>
          </motion.div>

          {/* 🔹 Posts List */}
          <div className="space-y-6">
            {posts.map((post) => (
              <motion.div
                key={post.id}
                layout
                className={`p-5 rounded-2xl shadow-md border ${
                  darkMode
                    ? "bg-gray-800 border-gray-700"
                    : "bg-white border-gray-200"
                }`}
              >
                {/* Author and Tags */}
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                    <User size={16} />
                    <span>{post.author}</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {post.tags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="text-xs px-2 py-1 rounded-full bg-indigo-100 text-indigo-700 dark:bg-indigo-700 dark:text-indigo-100"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Post Content */}
                <p className="mb-4 text-sm sm:text-base">{post.content}</p>

                {/* Actions */}
                <div className="flex items-center gap-4 mb-3">
                  <button
                    onClick={() => handleLike(post.id)}
                    className="flex items-center gap-2 text-sm text-gray-500 hover:text-indigo-500"
                  >
                    <ThumbsUp size={16} />
                    {post.likes}
                  </button>
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <MessageSquare size={16} />
                    {post.comments.length}
                  </div>
                </div>

                {/* Comments */}
                <div className="border-t pt-3 mt-3 border-gray-600/30">
                  {post.comments.map((comment) => (
                    <div
                      key={comment.id}
                      className={`text-sm mb-2 ${
                        darkMode ? "text-gray-300" : "text-gray-700"
                      }`}
                    >
                      <span className="font-medium">{comment.user}: </span>
                      {comment.text}
                    </div>
                  ))}

                  {/* Comment Input */}
                  <div className="flex items-center mt-3">
                    <input
                      type="text"
                      placeholder="Add a comment..."
                      className={`w-full rounded-lg px-3 py-2 border text-sm outline-none ${
                        darkMode
                          ? "bg-gray-700 border-gray-600 text-gray-100"
                          : "bg-gray-100 border-gray-300 text-gray-900"
                      }`}
                      value={commentText}
                      onChange={(e) => setCommentText(e.target.value)}
                    />
                    <button
                      onClick={() => handleComment(post.id)}
                      className="ml-2 bg-indigo-500 hover:bg-indigo-600 text-white px-3 py-2 rounded-lg"
                    >
                      <Send size={16} />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
