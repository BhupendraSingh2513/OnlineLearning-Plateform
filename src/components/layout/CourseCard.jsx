import { Star, Clock, Users } from "lucide-react";
import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { ThemeContext } from "../../contexts/ThemeContext";

export default function CourseCard({ course }) {
  const { darkMode } = useContext(ThemeContext);
  const navigate = useNavigate();

  return (
    <div
      onClick={() => {
        if (course.category === "JavaScript") {
          navigate("/js");
        } else if (course.category === "HTML") {
          navigate("/html");
        } else if (course.category === "CSS") {
          navigate("/css");
        }else if (course.category === "React") {
          navigate("/react");
        }
      }}
      className={`group rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 border transform hover:-translate-y-2 hover:scale-105 cursor-pointer ${
        darkMode
          ? "bg-gray-800 border-gray-700 hover:border-indigo-500 hover:shadow-indigo-500/20"
          : "bg-white border-gray-200 hover:border-indigo-400 hover:shadow-indigo-500/20"
      }`}
    >
      <div className="relative overflow-hidden">
        <img
          src={course.thumbnail}
          alt={course.title}
          className="w-full h-32 sm:h-36 md:h-40 lg:h-48 object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        <div className="absolute top-2 right-2 sm:top-3 sm:right-3 bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-full px-1.5 sm:px-2 py-0.5 sm:py-1 shadow-lg">
          <div className="flex items-center text-yellow-500">
            <Star size={12} className="sm:w-3.5 sm:h-3.5 mr-0.5 sm:mr-1 fill-current" />
            <span className="text-xs sm:text-sm font-semibold">{course.rating}</span>
          </div>
        </div>
        {/* Hover overlay with play button effect */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="bg-white/20 backdrop-blur-sm rounded-full p-3 shadow-lg">
            <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center">
              <div className="w-0 h-0 border-l-2 border-l-indigo-600 border-t-[0.5rem] border-t-transparent border-b-[0.5rem] border-b-transparent ml-0.5"></div>
            </div>
          </div>
        </div>
      </div>

      <div className="p-3 sm:p-4 md:p-5">
        <div className="mb-2 sm:mb-3">
          <span className={`inline-block px-2 sm:px-3 py-0.5 sm:py-1 rounded-full text-xs font-medium mb-1 sm:mb-2 ${
            darkMode
              ? "bg-indigo-900/50 text-indigo-300"
              : "bg-indigo-100 text-indigo-700"
          }`}>
            {course.category}
          </span>
          <h3 className={`text-sm sm:text-base md:text-lg lg:text-xl font-bold leading-tight mb-1 sm:mb-2 ${
            darkMode ? "text-white" : "text-gray-900"
          }`}>
            {course.title}
          </h3>
        </div>

        <div className="flex items-center justify-between text-xs sm:text-sm">
          <div className="flex items-center gap-2 sm:gap-3 md:gap-4">
            <div className={`flex items-center gap-0.5 sm:gap-1 ${
              darkMode ? "text-gray-400" : "text-gray-500"
            }`}>
              <Users size={14} className="sm:w-4 sm:h-4" />
              <span>{course.students.toLocaleString()}</span>
            </div>
            <div className={`flex items-center gap-0.5 sm:gap-1 ${
              darkMode ? "text-gray-400" : "text-gray-500"
            }`}>
              <Clock size={14} className="sm:w-4 sm:h-4" />
              <span>8h</span>
            </div>
          </div>
        </div>

        <div className="mt-3 sm:mt-4 pt-3 sm:pt-4 border-t border-gray-200 dark:border-gray-700">
          <button className={`w-full py-2 sm:py-3 px-3 sm:px-4 rounded-xl font-semibold transition-all duration-300 text-xs sm:text-sm md:text-base ${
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
