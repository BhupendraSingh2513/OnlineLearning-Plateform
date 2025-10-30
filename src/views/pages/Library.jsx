import { useState, useEffect, useContext } from "react";
import { motion } from "framer-motion";
import { Search, BookOpen, Star, Loader2 } from "lucide-react";
import { ThemeContext } from "../../contexts/ThemeContext";
import BookModal from "../../components/BookModal";

export default function Library() {
  const { darkMode } = useContext(ThemeContext);
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [selectedBook, setSelectedBook] = useState(null);

  // 🔹 Mock Data (simulated API)
  useEffect(() => {
    setLoading(true);
    setTimeout(() => {
      setBooks([
        {
          id: 1,
          title: "Introduction to Algorithms",
          author: "Thomas H. Cormen",
          category: "Computer Science",
          rating: 4.8,
          thumbnail:
            "https://images.unsplash.com/photo-1553729459-efe14ef6055d",
        },
        {
          id: 2,
          title: "The Psychology of Learning",
          author: "John R. Anderson",
          category: "Psychology",
          rating: 4.6,
          thumbnail:
            "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f",
        },
        {
          id: 3,
          title: "Clean Code: A Handbook of Agile Software Craftsmanship",
          author: "Robert C. Martin",
          category: "Programming",
          rating: 4.9,
          thumbnail:
            "https://images.unsplash.com/photo-1512820790803-83ca734da794",
        },
        {
          id: 4,
          title: "Artificial Intelligence: Modern Approach",
          author: "Stuart Russell",
          category: "AI & ML",
          rating: 4.7,
          thumbnail:
            "https://images.unsplash.com/photo-1519681393784-d120267933ba",
        },
        {
          id: 5,
          title: "The Great Gatsby",
          author: "F. Scott Fitzgerald",
          category: "Fiction",
          rating: 4.5,
          thumbnail:
            "https://images.unsplash.com/photo-1528209392029-177a5a6f3d5b",
        },
      ]);
      setLoading(false);
    }, 1000);
  }, []);

  // 🔹 Filter books
  const filteredBooks = books.filter(
    (b) =>
      b.title.toLowerCase().includes(search.toLowerCase()) &&
      (category === "All" || b.category === category)
  );

  return (
    <>
      <div
        className={`min-h-screen transition-colors duration-300 ${
          darkMode ? "bg-gray-900 text-gray-100" : "bg-gray-50 text-gray-900"
        }`}
      >
        <div className="max-w-6xl mx-auto px-6 py-8">
          {/* 🔹 Header */}
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-8">
            <h2 className="text-3xl font-semibold flex items-center gap-2">
              <BookOpen className="text-indigo-500" /> Digital Library
            </h2>

            {/* Search & Filter */}
            <div className="flex flex-wrap items-center gap-3">
              <div
                className={`flex items-center px-3 py-2 rounded-lg w-64 ${
                  darkMode ? "bg-gray-800" : "bg-white"
                } border border-gray-300 dark:border-gray-700 shadow-sm`}
              >
                <Search size={18} className="text-gray-400 mr-2" />
                <input
                  type="text"
                  placeholder="Search books..."
                  className="w-full outline-none bg-transparent text-sm"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>

              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="rounded-lg border border-gray-300 dark:border-gray-700 px-3 py-2 text-sm bg-transparent"
              >
                <option>All</option>
                <option>Computer Science</option>
                <option>Programming</option>
                <option>AI & ML</option>
                <option>Psychology</option>
                <option>Fiction</option>
              </select>
            </div>
          </div>

          {/* 🔹 Loading or Books Grid */}
          {loading ? (
            <div className="flex justify-center items-center h-64">
              <Loader2 className="animate-spin text-indigo-500" size={48} />
            </div>
          ) : filteredBooks.length > 0 ? (
            <motion.div
              layout
              className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
            >
              {filteredBooks.map((book) => (
                <motion.div
                  key={book.id}
                  whileHover={{ scale: 1.03 }}
                  onClick={() => setSelectedBook(book)}
                  className={`rounded-2xl shadow-md overflow-hidden transition-all cursor-pointer ${
                    darkMode
                      ? "bg-gray-800 hover:bg-gray-700"
                      : "bg-white hover:bg-indigo-50"
                  }`}
                >
                  <img
                    src={book.thumbnail}
                    alt={book.title}
                    className="w-full h-40 object-cover"
                  />
                  <div className="p-4">
                    <h3 className="text-lg font-semibold text-indigo-600 mb-1">
                      {book.title}
                    </h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">
                      by {book.author}
                    </p>
                    <div className="flex items-center justify-between text-sm">
                      <span
                        className={`px-2 py-1 rounded-full text-xs ${
                          darkMode
                            ? "bg-gray-700 text-gray-300"
                            : "bg-indigo-100 text-indigo-700"
                        }`}
                      >
                        {book.category}
                      </span>
                      <div className="flex items-center gap-1 text-yellow-400">
                        <Star size={14} fill="currentColor" />
                        {book.rating}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <p className="text-center text-gray-500 mt-10">
              No books found matching your search.
            </p>
          )}
        </div>
      </div>

      {/* Book Modal */}
      <BookModal book={selectedBook} onClose={() => setSelectedBook(null)} />
    </>
  );
}
