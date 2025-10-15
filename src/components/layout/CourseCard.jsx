import { motion } from "framer-motion";

export default function CourseCard({ title, darkMode }) {
  return (
    <motion.div
      whileHover={{ scale: 1.03 }}
      className={`rounded-2xl shadow-md p-5 transition-colors cursor-pointer ${
        darkMode
          ? "bg-gray-800 hover:bg-gray-700 text-gray-100"
          : "bg-white hover:bg-indigo-50 text-gray-800"
      }`}
    >
      <h3 className="text-lg font-semibold text-indigo-600 mb-2">{title}</h3>
      <p
        className={`text-sm ${
          darkMode ? "text-gray-400" : "text-gray-500"
        }`}
      >
        Learn the fundamentals of modern web development.
      </p>
    </motion.div>
  );
}
