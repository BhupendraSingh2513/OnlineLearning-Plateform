import { Star, Clock, Users } from "lucide-react";
import { useContext } from "react";
import { ThemeContext } from "../../contexts/ThemeContext";

export default function CourseCard({ course }) {
  const { darkMode } = useContext(ThemeContext);

  return (
    <div
      className={`group rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 border transform hover:-translate-y-2 hover:scale-105 ${
        darkMode
          ? "bg-gray-800 border-gray-700 hover:border-indigo-500"
          : "bg-white border-gray-200 hover:border-indigo-400"
      }`}
    >
      <div className="relative overflow-hidden">
        <img
          src={course.thumbnail}
          alt={course.title}
          className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        <div className="absolute top-3 right-3 bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-full px-2 py-1">
          <div className="flex items-center text-yellow-500">
            <Star size={14} className="mr-1 fill-current" />
            <span className="text-sm font-semibold">{course.rating}</span>
          </div>
        </div>
      </div>

      <div className="p-5">
        <div className="mb-3">
          <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium mb-2 ${
            darkMode
              ? "bg-indigo-900/50 text-indigo-300"
              : "bg-indigo-100 text-indigo-700"
          }`}>
            {course.category}
          </span>
          <h3 className={`text-xl font-bold leading-tight mb-2 ${
            darkMode ? "text-white" : "text-gray-900"
          }`}>
            {course.title}
          </h3>
        </div>

        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center gap-4">
            <div className={`flex items-center gap-1 ${
              darkMode ? "text-gray-400" : "text-gray-500"
            }`}>
              <Users size={16} />
              <span>{course.students.toLocaleString()}</span>
            </div>
            <div className={`flex items-center gap-1 ${
              darkMode ? "text-gray-400" : "text-gray-500"
            }`}>
              <Clock size={16} />
              <span>8h</span>
            </div>
          </div>
        </div>

        <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
          <button className={`w-full py-3 px-4 rounded-xl font-semibold transition-all duration-300 ${
            darkMode
              ? "bg-indigo-600 hover:bg-indigo-700 text-white"
              : "bg-indigo-600 hover:bg-indigo-700 text-white"
          } hover:shadow-lg transform hover:scale-105`}>
            Continue Learning
          </button>
        </div>
      </div>
    </div>
  );
}
