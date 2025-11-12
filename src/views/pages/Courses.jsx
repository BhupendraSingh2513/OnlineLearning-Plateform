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
          title: "Full-Stack Web Development Bootcamp",
          instructor: "John Carter",
          category: "Web Development",
          level: "Intermediate",
          rating: 4.8,
          students: 5400,
          duration: "40 hours",
          price: "₹499",
          progress: 70,
          thumbnail:
            "https://images.unsplash.com/photo-1508780709619-79562169bc64",
        },
        {
          id: 2,
          title: "Python for Data Science and Machine Learning",
          instructor: "Dr. Aisha Singh",
          category: "Data Science",
          level: "Beginner",
          rating: 4.6,
          students: 7800,
          duration: "35 hours",
          price: "₹399",
          progress: 40,
          thumbnail:
            "https://images.unsplash.com/photo-1519389950473-47ba0277781c",
        },
        {
          id: 3,
          title: "UI/UX Design Fundamentals",
          instructor: "Rachel Kim",
          category: "Design",
          level: "Beginner",
          rating: 4.7,
          students: 4200,
          duration: "20 hours",
          price: "₹299",
          progress: 90,
          thumbnail:
            "https://images.unsplash.com/photo-1587613865763-4b8b0a1b1e59",
        },
        {
          id: 4,
          title: "JavaScript Tutorial",
          instructor: "Bhupendra Singh",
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
            <option>Web Development</option>
            <option>Data Science</option>
            <option>JavaScript</option>
            <option>Design</option>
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
