import { Star } from "lucide-react";
import { useContext } from "react";
import { ThemeContext } from "../../contexts/ThemeContext";

export default function CourseCard({ course }) {
  const { darkMode } = useContext(ThemeContext);

  return (
    <div
      className={`rounded-xl overflow-hidden shadow-md transition-all duration-300 border ${
        darkMode
          ? "bg-gray-800 border-gray-700 hover:border-indigo-500"
          : "bg-white border-gray-200 hover:border-indigo-400"
      }`}
    >
      <img
        src={course.thumbnail}
        alt={course.title}
        className="w-full h-40 object-cover"
      />
      <div className="p-4">
        <h3 className="text-lg font-semibold mb-1">{course.title}</h3>
        <p className="text-sm text-gray-500 mb-2">{course.category}</p>
        <div className="flex items-center justify-between">
          <div className="flex items-center text-yellow-400">
            <Star size={16} className="mr-1" /> {course.rating}
          </div>
          <p className="text-sm text-gray-400">{course.students} students</p>
        </div>
      </div>
    </div>
  );
}
