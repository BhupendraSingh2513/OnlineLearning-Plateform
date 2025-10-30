import { useContext } from "react";
import { X, Star, BookOpen } from "lucide-react";
import { ThemeContext } from "../contexts/ThemeContext";

export default function BookModal({ book, onClose }) {
  const { darkMode } = useContext(ThemeContext);

  if (!book) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div
        className={`relative max-w-md w-full rounded-2xl shadow-2xl overflow-hidden ${
          darkMode ? "bg-gray-800 text-gray-100" : "bg-white text-gray-900"
        }`}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black bg-opacity-20 hover:bg-opacity-30 transition-colors"
        >
          <X size={20} className="text-white" />
        </button>

        {/* Book Image */}
        <img
          src={book.thumbnail}
          alt={book.title}
          className="w-full h-48 object-cover"
        />

        {/* Content */}
        <div className="p-6">
          <h2 className="text-2xl font-bold mb-2 text-indigo-600">
            {book.title}
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 mb-4">
            by {book.author}
          </p>

          <div className="flex items-center justify-between mb-4">
            <span
              className={`px-3 py-1 rounded-full text-sm font-medium ${
                darkMode
                  ? "bg-gray-700 text-gray-300"
                  : "bg-indigo-100 text-indigo-700"
              }`}
            >
              {book.category}
            </span>
            <div className="flex items-center gap-1 text-yellow-400">
              <Star size={16} fill="currentColor" />
              <span className="font-semibold">{book.rating}</span>
            </div>
          </div>

          <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">
            This is a sample description for the book. In a real application,
            this would contain the book's synopsis, publication details, and
            other relevant information.
          </p>

          {/* Action Buttons */}
          <div className="flex gap-3">
            <button className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white py-2 px-4 rounded-lg font-medium transition-colors flex items-center justify-center gap-2">
              <BookOpen size={18} />
              Read Now
            </button>
            <button className="flex-1 border border-indigo-600 text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-900 py-2 px-4 rounded-lg font-medium transition-colors">
              Add to Favorites
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
