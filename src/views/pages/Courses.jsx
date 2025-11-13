import { useState, useEffect, useContext } from "react";
import { Search } from "lucide-react";
import { ThemeContext } from "../../contexts/ThemeContext";
import CourseCard from "../../components/layout/CourseCard";

export default function Courses() {
  const { darkMode } = useContext(ThemeContext);
  const [courses, setCourses] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("Newest");

  // Mock data (simulate API call)
  useEffect(() => {
    setTimeout(() => {
      setCourses([
        {
          id: 1,
          title: "React Tutorial",
          instructor: "Mr. Bhupendra Singh",
          category: "React",
          level: "Intermediate",
          rating: 4.8,
          students: 5400,
          duration: "40 hours",
          price: "₹499",
          progress: 70,
          thumbnail:
            "http://www.goodworklabs.com/wp-content/uploads/2016/10/reactjs.png",
        },
        {
          id: 2,
          title: "JavaScript Tutorial",
          instructor: "Mr. Bhupendra Singh",
          category: "JavaScript",
          level: "Advanced",
          rating: 4.9,
          students: 6300,
          duration: "45 hours",
          price: "₹599",
          progress: 20,
          thumbnail:
            "https://st3.depositphotos.com/1350793/13201/i/450/depositphotos_132018578-stock-photo-javascript-concept-with-hand.jpg",
        },
        {
          id: 3,
          title: "CSS Tutorial",
          instructor: "Mr. Bhhupendra Singh",
          category: "CSS",
          level: "Beginner",
          rating: 4.7,
          students: 4200,
          duration: "20 hours",
          price: "₹299",
          progress: 90,
          thumbnail:
            "https://blog.logrocket.com/wp-content/uploads/2022/10/how-create-confetti-effect-css.png?is-pending-load=1",
        },
        {
          id: 4,
          title: "HTML Tutorial",
          instructor: "Mr. Bhupendra Singh",
          category: "HTML",
          level: "Beginner",
          rating: 4.6,
          students: 7800,
          duration: "35 hours",
          price: "₹399",
          progress: 40,
          thumbnail:
            "https://html.com/wp-content/uploads/html-hpg-featured-new.png",
        },
      ]);
    }, 800);
  }, []);

  const filteredCourses = courses
    .filter(
      (c) =>
        c.title.toLowerCase().includes(search.toLowerCase()) &&
        (category === "All" || c.category === category)
    )
    .sort((a, b) =>
      sort === "Newest"
        ? b.id - a.id
        : sort === "Highest Rated"
        ? b.rating - a.rating
        : a.title.localeCompare(b.title)
    );

  return (
    <div
      className={`transition-colors duration-300 ${
        darkMode ? "text-gray-100" : "text-gray-900"
      }`}
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 gap-3">
        <h2 className="text-2xl font-semibold">Explore Our Courses</h2>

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
              placeholder="Search courses..."
              className="w-full outline-none bg-transparent text-sm"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          {/* Filter */}
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="rounded-lg border border-gray-300 dark:border-gray-700 px-3 py-2 text-sm bg-transparent"
          >
            <option>All</option>
            <option>React</option>
            <option>JavaScript</option>
            <option>CSS</option>
            <option>HTML</option>
          </select>

          {/* Sort */}
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="rounded-lg border border-gray-300 dark:border-gray-700 px-3 py-2 text-sm bg-transparent"
          >
            <option>Newest</option>
            <option>Highest Rated</option>
            <option>Alphabetical</option>
          </select>
        </div>
      </div>

      {/* Courses Grid */}
      {filteredCourses.length > 0 ? (
        <div
          className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4"
        >
          {filteredCourses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      ) : (
        <p className="text-center text-gray-500 mt-10">
          No courses found matching your search.
        </p>
      )}
    </div>
  );
}
