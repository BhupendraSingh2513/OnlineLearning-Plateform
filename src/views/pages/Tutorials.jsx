import { useState, useEffect, useContext } from "react";
import { motion } from "framer-motion";
import { PlayCircle, Clock, Search, Star, Loader2, ArrowUpDown } from "lucide-react";
import { ThemeContext } from "../../contexts/ThemeContext";
import Layout from "../../components/Layout";

export default function Tutorials() {
  const { darkMode } = useContext(ThemeContext);
  const [tutorials, setTutorials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sortBy, setSortBy] = useState("rating");

  // 🔹 Mock tutorial data (simulating API)
  useEffect(() => {
    const fetchTutorials = async () => {
      try {
        setLoading(true);
        setError(null);
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 800));
        setTutorials([
          {
            id: 1,
            title: "Introduction to React",
            category: "Web Development",
            duration: "15 min",
            rating: 4.8,
            progress: 80,
            thumbnail:
              "https://images.unsplash.com/photo-1587620931276-d97f425f62b9",
            instructor: "John Doe",
          },
          {
            id: 2,
            title: "Tailwind CSS Crash Course",
            category: "Web Design",
            duration: "10 min",
            rating: 4.6,
            progress: 60,
            thumbnail:
              "https://images.unsplash.com/photo-1612831662375-295c1003d3d1",
            instructor: "Sarah Kim",
          },
          {
            id: 3,
            title: "Python for Beginners",
            category: "Data Science",
            duration: "25 min",
            rating: 4.9,
            progress: 40,
            thumbnail:
              "https://images.unsplash.com/photo-1581090700227-1e37b190418e",
            instructor: "Dr. Aisha Singh",
          },
          {
            id: 4,
            title: "Intro to Machine Learning",
            category: "AI & ML",
            duration: "30 min",
            rating: 4.7,
            progress: 20,
            thumbnail:
              "https://images.unsplash.com/photo-1635070041078-e363dbe005cb",
            instructor: "Arun Mehta",
          },
        ]);
      } catch {
        setError("Failed to load tutorials. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchTutorials();
  }, []);

  // 🔹 Sorting and filtering logic
  const filteredTutorials = tutorials
    .filter(
      (t) =>
        t.title.toLowerCase().includes(search.toLowerCase()) &&
        (category === "All" || t.category === category)
    )
    .sort((a, b) => {
      if (sortBy === "rating") {
        return b.rating - a.rating;
      } else if (sortBy === "duration") {
        const aDuration = parseInt(a.duration);
        const bDuration = parseInt(b.duration);
        return aDuration - bDuration;
      }
      return 0;
    });

  return (
    <>
      <div
        className={`min-h-screen transition-colors duration-300 ${
          darkMode ? "bg-gray-900 text-gray-100" : "bg-gray-50 text-gray-900"
        }`}
      >
        <div className="max-w-6xl mx-auto px-4 py-8">
          {/* 🔹 Header */}
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-8 gap-4">
            <h2 className="text-3xl font-semibold text-indigo-500">
              Tutorials & Learning Videos
            </h2>

            <div className="flex flex-col sm:flex-row flex-wrap items-start sm:items-center gap-3">
              {/* Search Bar */}
              <div
                className={`flex items-center px-3 py-2 rounded-lg w-full sm:w-64 ${
                  darkMode ? "bg-gray-800" : "bg-white"
                } border border-gray-300 dark:border-gray-700 shadow-sm`}
              >
                <Search size={18} className="text-gray-400 mr-2" />
                <input
                  type="text"
                  placeholder="Search tutorials..."
                  className="w-full outline-none bg-transparent text-sm"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>

              {/* Category Filter */}
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="rounded-lg border border-gray-300 dark:border-gray-700 px-3 py-2 text-sm bg-transparent"
              >
                <option>All</option>
                <option>Web Development</option>
                <option>Web Design</option>
                <option>Data Science</option>
                <option>AI & ML</option>
              </select>

              {/* Sort By */}
              <div className="flex items-center gap-2">
                <ArrowUpDown size={16} className="text-gray-400" />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="rounded-lg border border-gray-300 dark:border-gray-700 px-3 py-2 text-sm bg-transparent"
                >
                  <option value="rating">Sort by Rating</option>
                  <option value="duration">Sort by Duration</option>
                </select>
              </div>
            </div>
          </div>

          {/* 🔹 Loading State */}
          {loading && (
            <div className="flex justify-center items-center py-20">
              <Loader2 className="animate-spin text-indigo-500 w-8 h-8" />
              <span className="ml-2 text-gray-500">Loading tutorials...</span>
            </div>
          )}

          {/* 🔹 Error State */}
          {error && (
            <div className="text-center py-20">
              <p className="text-red-500 mb-4">{error}</p>
              <button
                onClick={() => window.location.reload()}
                className="px-4 py-2 bg-indigo-500 text-white rounded-lg hover:bg-indigo-600 transition"
              >
                Try Again
              </button>
            </div>
          )}

          {/* 🔹 Tutorials Grid */}
          {!loading && !error && filteredTutorials.length > 0 ? (
            <motion.div
              layout
              className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
            >
              {filteredTutorials.map((tutorial) => (
                <motion.div
                  key={tutorial.id}
                  whileHover={{ scale: 1.03 }}
                  className={`rounded-2xl overflow-hidden shadow-md cursor-pointer transition-colors ${
                    darkMode ? "bg-gray-800" : "bg-white"
                  }`}
                >
                  <div className="relative">
                    <img
                      src={tutorial.thumbnail}
                      alt={tutorial.title}
                      className="h-40 w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center opacity-0 hover:opacity-100 transition">
                      <PlayCircle className="text-white w-10 h-10" />
                    </div>
                  </div>

                  <div className="p-4 space-y-2">
                    <h3 className="text-lg font-semibold text-indigo-500">
                      {tutorial.title}
                    </h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      By {tutorial.instructor}
                    </p>

                    <div className="flex justify-between items-center text-sm mt-2">
                      <span className="flex items-center gap-1 text-yellow-400">
                        <Star size={14} /> {tutorial.rating}
                      </span>
                      <span className="flex items-center gap-1 text-gray-400">
                        <Clock size={14} /> {tutorial.duration}
                      </span>
                    </div>

                    {/* Progress Bar */}
                    <div className="mt-3 bg-gray-300 dark:bg-gray-700 rounded-full h-2">
                      <div
                        className="bg-indigo-500 h-2 rounded-full"
                        style={{ width: `${tutorial.progress}%` }}
                      ></div>
                    </div>

                    <p className="text-xs mt-1 text-gray-500 dark:text-gray-400">
                      {tutorial.progress}% completed
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          ) : (
            !loading && !error && (
              <p className="text-center text-gray-500 mt-10">
                No tutorials found matching your search.
              </p>
            )
          )}
        </div>
      </div>
    </>
  );
}
