import { useState, useEffect, useContext } from "react";
import { motion } from "framer-motion";
import { Search, Clock, FileText, CheckCircle, XCircle } from "lucide-react";
import { ThemeContext } from "../../contexts/ThemeContext";
import Layout from "../../components/Layout";
import { useNavigate } from "react-router-dom";

export default function Assignments() {
  const { darkMode } = useContext(ThemeContext);

  const navigate = useNavigate(); // ✅ FIXED (missing before)

  const [assignments, setAssignments] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  // 🔹 Mock API Data
  useEffect(() => {
    setTimeout(() => {
      setAssignments([
        {
          id: 1,
          title: "HTML",
          course: "Web Development",
          dueDate: "2025-10-20",
          status: "Pending",
          marks: null,
          progress: 60,
        },
        {
          id: 2,
          title: "CSS",
          course: "Web Development",
          dueDate: "2025-10-18",
          status: "Submitted",
          marks: 92,
          progress: 100,
        },
        {
          id: 3,
          title: "JavaScript",
          course: "Web Development",
          dueDate: "2025-10-22",
          status: "Overdue",
          marks: null,
          progress: 30,
        },
        {
          id: 4,
          title: "React Js",
          course: "Web Development",
          dueDate: "2025-10-19",
          status: "Submitted",
          marks: 88,
          progress: 100,
        },
        {
          id: 5,
          title: "Node Js",
          course: "Web Development",
          dueDate: "2025-10-19",
          status: "Submitted",
          marks: 98,
          progress: 100,
        },
        {
          id: 6,
          title: "Express Js",
          course: "Web Development",
          dueDate: "2025-10-19",
          status: "Submitted",
          marks: 87,
          progress: 100,
        },
      ]);
    }, 1000);
  }, []);

  // 🔹 Filter Logic
  const filteredAssignments = assignments.filter(
    (a) =>
      a.title.toLowerCase().includes(search.toLowerCase()) &&
      (filter === "All" || a.status === filter)
  );

  return (
    <div
      className={`transition-colors duration-300 ${
        darkMode ? "text-gray-100" : "text-gray-900"
      }`}
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 gap-3">
        <h2 className="text-2xl font-semibold">Assignments</h2>

        <div className="flex flex-wrap items-center gap-3">
          {/* Search */}
          <div
            className={`flex items-center px-3 py-2 rounded-lg w-64 ${
              darkMode ? "bg-gray-800" : "bg-white"
            } border border-gray-300 dark:border-gray-700 shadow-sm`}
          >
            <Search size={18} className="text-gray-400 mr-2" />
            <input
              type="text"
              placeholder="Search assignments..."
              className="w-full outline-none bg-transparent text-sm"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          {/* Filter */}
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="rounded-lg border border-gray-300 dark:border-gray-700 px-3 py-2 text-sm bg-transparent"
          >
            <option>All</option>
            <option>Pending</option>
            <option>Submitted</option>
            <option>Overdue</option>
          </select>
        </div>
      </div>

      {/* Assignment List */}
      {filteredAssignments.length > 0 ? (
        <motion.div
          layout
          className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
        >
          {filteredAssignments.map((a) => (
            <motion.div
              key={a.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className={`rounded-2xl p-5 shadow-md border cursor-pointer ${
                darkMode
                  ? "bg-gray-800 border-gray-700"
                  : "bg-white border-gray-200"
              }`}
              onClick={() => {
                if (a.title === "HTML") {
                  navigate("/assignments/html");
                }
                else if (a.title === "CSS") {
                  navigate("/assignments/css");
                }
                else if (a.title === "JavaScript") {
                  navigate("/assignments/javascript");
                }
                else if (a.title === "React Js") {
                  navigate("/assignments/react");
                }
                else if (a.title === "Node Js") {
                  navigate("/assignments/node");
                }
                else if (a.title === "Express Js") {
                  navigate("/assignments/express");
                }
              }}
            >
              <div className="flex justify-between items-center mb-3">
                <div className="flex items-center gap-2">
                  <FileText className="text-indigo-500" size={20} />
                  <h3 className="font-semibold">{a.title}</h3>
                </div>

                {a.status === "Submitted" ? (
                  <CheckCircle className="text-green-500" size={20} />
                ) : a.status === "Overdue" ? (
                  <XCircle className="text-red-500" size={20} />
                ) : (
                  <Clock className="text-yellow-500" size={20} />
                )}
              </div>

              <p className="text-sm text-gray-500 mb-1">
                Course: <span className="text-gray-400">{a.course}</span>
              </p>
              <p className="text-sm text-gray-500 mb-3">
                Due: <span className="text-gray-400">{a.dueDate}</span>
              </p>

              {/* Progress bar */}
              <div className="w-full bg-gray-300 dark:bg-gray-700 h-2 rounded-full mb-3">
                <div
                  className="h-2 rounded-full bg-indigo-500"
                  style={{ width: `${a.progress}%` }}
                ></div>
              </div>

              <div className="flex justify-between text-sm">
                <span
                  className={`font-medium ${
                    a.status === "Pending"
                      ? "text-yellow-500"
                      : a.status === "Submitted"
                      ? "text-green-500"
                      : "text-red-500"
                  }`}
                >
                  {a.status}
                </span>

                {a.marks ? (
                  <span className="text-indigo-500 font-semibold">
                    Marks: {a.marks}
                  </span>
                ) : (
                  <span className="text-gray-400">Not graded</span>
                )}
              </div>
            </motion.div>
          ))}
        </motion.div>
      ) : (
        <p className="text-center text-gray-500 mt-10">
          No assignments found.
        </p>
      )}
    </div>
  );
}
