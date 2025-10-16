import {
  BookOpen,
  CheckCircle,
  Clock,
  Award,
} from "lucide-react";
import { useContext } from "react";
import { ThemeContext } from "../../contexts/ThemeContext";

export default function Dashboard() {
  const { darkMode } = useContext(ThemeContext);
  const stats = [
    { title: "Total Courses", value: 12, icon: BookOpen },
    { title: "Completed", value: 7, icon: CheckCircle },
    { title: "In Progress", value: 3, icon: Clock },
    { title: "Certificates", value: 5, icon: Award },
  ];

  const courses = [
    { name: "React Fundamentals", progress: 80 },
    { name: "Node.js Mastery", progress: 60 },
    { name: "Python for Beginners", progress: 90 },
    { name: "Data Structures", progress: 50 },
    { name: "AI Basics", progress: 30 },
  ];

  const activities = [
    "Completed lesson: React Hooks",
    "Scored 92% in JavaScript Quiz",
    "Started course: Node.js Mastery",
    "Earned Certificate: HTML5 & CSS3",
  ];

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div>
        <h1 className="text-3xl font-bold text-indigo-600">
          👋 Welcome back, Aadi!
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Here’s an overview of your learning progress today.
        </p>
      </div>

      {/* Stats Section */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((item) => (
          <div
            key={item.title}
            className={`rounded-xl shadow-md p-5 flex items-center gap-4 transition-colors duration-300
              ${darkMode ? "bg-gray-800 hover:bg-gray-700" : "bg-white hover:bg-indigo-50"}
            `}
          >
            <item.icon className="w-8 h-8 text-indigo-500" />
            <div>
              <h3 className="text-lg font-semibold">{item.title}</h3>
              <p className="text-2xl font-bold text-indigo-600">{item.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Courses Progress Section */}
      <div>
        <h2 className="text-2xl font-semibold mb-4">📘 Your Courses</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course) => (
            <div
              key={course.name}
              className={`rounded-xl shadow-md p-5 transition-colors duration-300
                ${darkMode ? "bg-gray-800 hover:bg-gray-700" : "bg-white hover:bg-indigo-50"}
              `}
            >
              <h3 className="text-lg font-semibold text-indigo-600 mb-2">
                {course.name}
              </h3>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5 mb-2">
                <div
                  className="bg-indigo-500 h-2.5 rounded-full"
                  style={{ width: `${course.progress}%` }}
                />
              </div>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                {course.progress}% Complete
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Activity Section */}
      <div>
        <h2 className="text-2xl font-semibold mb-4">🕒 Recent Activity</h2>
        <div
          className={`rounded-xl shadow-md p-5 transition-colors duration-300 ${
            darkMode ? "bg-gray-800" : "bg-white"
          }`}
        >
          <ul className="space-y-3">
            {activities.map((activity, i) => (
              <li
                key={i}
                className={`border-b pb-2 last:border-none transition-colors ${
                  darkMode
                    ? "border-gray-700 text-gray-300"
                    : "border-gray-200 text-gray-700"
                }`}
              >
                {activity}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
