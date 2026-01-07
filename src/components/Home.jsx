import React from "react";
import { useNavigate } from "react-router-dom";
import CourseCard from "./layout/CourseCard";
import {
  BookOpen,
  TrendingUp,
  Users,
  Award,
  Star,
  Calendar,
  Trophy,
  Zap,
} from "lucide-react";

export const Home = () => {
  const navigate = useNavigate();

  const stats = [
    {
      title: "Courses Enrolled",
      value: 24,
      icon: BookOpen,
      color: "from-blue-500 to-blue-600",
      bg: "bg-blue-50 dark:bg-blue-900/20",
    },
    {
      title: "Progress",
      value: "87%",
      icon: TrendingUp,
      color: "from-green-500 to-green-600",
      bg: "bg-green-50 dark:bg-green-900/20",
    },
    {
      title: "Certificates",
      value: 12,
      icon: Award,
      color: "from-purple-500 to-purple-600",
      bg: "bg-purple-50 dark:bg-purple-900/20",
    },
    {
      title: "Hours Learned",
      value: 156,
      icon: Users,
      color: "from-orange-500 to-red-500",
      bg: "bg-orange-50 dark:bg-orange-900/20",
    },
  ];

  const featuredCourses = [
    {
      title: "Advanced React Patterns",
      category: "Frontend",
      rating: 4.9,
      students: 2500,
      instructor: "Sarah Chen",
    },
    {
      title: "Machine Learning Fundamentals",
      category: "AI/ML",
      rating: 4.8,
      students: 1800,
      instructor: "Dr. Michael Lee",
    },
    // {
    //   title: "Full-Stack Development",
    //   category: "Web Development",
    //   rating: 4.7,
    //   students: 3200,
    //   instructor: "Alex Rodriguez",
    // },
    {
      title: "Data Science with Python",
      category: "Data Science",
      rating: 4.9,
      students: 2100,
      instructor: "Emma Watson",
    },
    // {
    //   title: "Cloud Architecture",
    //   category: "DevOps",
    //   rating: 4.6,
    //   students: 1500,
    //   instructor: "James Kim",
    // },
    {
      title: "Mobile App Development",
      category: "Mobile",
      rating: 4.8,
      students: 2800,
      instructor: "Lisa Park",
    },
  ];

  const achievements = [
    {
      title: "Top Learner",
      description: "Ranked in top 5% this month",
      icon: Trophy,
    },
    {
      title: "Streak Master",
      description: "30-day learning streak",
      icon: Calendar,
    },
    {
      title: "Knowledge Seeker",
      description: "Completed 50+ lessons",
      icon: Star,
    },
  ];

  return (
    <div className="px-4 sm:px-6 lg:px-8 py-4 sm:py-6 w-full max-w-7xl mx-auto">
      {/* Hero Section */}
      <div className="relative overflow-hidden rounded-3xl mb-6 sm:mb-10 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 dark:from-indigo-800 dark:via-purple-800 dark:to-pink-800 shadow-2xl">
        <div className="absolute inset-0 bg-black/10"></div>
        {/* Animated background elements */}
        <div className="absolute inset-0">
          <div className="absolute top-10 left-10 w-20 h-20 bg-white/5 rounded-full animate-bounce"></div>
          <div className="absolute top-20 right-20 w-16 h-16 bg-white/5 rounded-full animate-pulse"></div>
          <div className="absolute bottom-20 left-20 w-12 h-12 bg-white/5 rounded-full animate-ping"></div>
        </div>
        <div className="relative px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-16">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-3 sm:mb-4 animate-pulse leading-tight drop-shadow-lg">
              Welcome Back to <span className="text-yellow-300 animate-pulse">LearnHub</span>!
            </h1>
            <p className="text-sm sm:text-base md:text-lg lg:text-xl text-indigo-100 mb-6 sm:mb-8 animate-fade-in-up drop-shadow-md">
              Continue your learning journey and unlock new possibilities
            </p>
            <div className="flex flex-wrap justify-center gap-2 sm:gap-3 md:gap-4 animate-fade-in-up">
              {[
                { icon: BookOpen, label: "50+ Courses" },
                { icon: Users, label: "10K+ Students" },
                { icon: Award, label: "Certified Learning" },
              ].map((item, i) => (
                <div
                  key={i}
                  className="flex items-center gap-1 sm:gap-2 bg-white/20 backdrop-blur-md rounded-full px-2 sm:px-3 md:px-4 py-1 sm:py-2 text-xs sm:text-sm md:text-base text-white hover:bg-white/30 transition-all duration-300 hover:scale-105 shadow-lg"
                >
                  <item.icon className="w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5" />
                  <span className="font-medium">{item.label}</span>
                </div>
              ))}
            </div>
            <div className="mt-6 sm:mt-8 animate-fade-in-up">
              <button
                onClick={() => navigate('/courses')}
                className="w-full sm:w-auto px-6 sm:px-8 py-2 sm:py-3 bg-white text-indigo-600 font-semibold rounded-full hover:bg-gray-100 transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:scale-105 text-sm sm:text-base hover:shadow-indigo-500/25"
              >
                Start Learning Now
              </button>
            </div>
          </div>
        </div>

        {/* Enhanced decorative elements */}
        <div className="absolute top-0 right-0 w-12 sm:w-20 md:w-32 h-12 sm:h-20 md:h-32 bg-white/10 rounded-full -translate-y-6 sm:-translate-y-10 md:-translate-y-16 translate-x-6 sm:translate-x-10 md:translate-x-16 animate-bounce shadow-lg"></div>
        <div className="absolute bottom-0 left-0 w-10 sm:w-16 md:w-24 h-10 sm:h-16 md:h-24 bg-white/10 rounded-full translate-y-4 sm:translate-y-6 md:translate-y-12 -translate-x-4 sm:-translate-x-6 md:-translate-x-12 animate-pulse shadow-lg"></div>
        {/* Additional floating elements */}
        <div className="absolute top-1/2 left-1/4 w-6 h-6 bg-yellow-300/20 rounded-full animate-ping"></div>
        <div className="absolute bottom-1/3 right-1/3 w-8 h-8 bg-pink-300/20 rounded-full animate-pulse"></div>
      </div>

      {/* Stats Section */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 md:gap-6 mb-6 sm:mb-10">
        {stats.map((item) => (
          <div
            key={item.title}
            className={`relative overflow-hidden rounded-2xl shadow-xl p-3 sm:p-4 md:p-6 flex items-center gap-2 sm:gap-3 md:gap-4 transition-all duration-300 hover:scale-105 hover:shadow-2xl ${item.bg} border border-gray-200 dark:border-gray-700`}
          >
            <div
              className={`p-2 sm:p-3 md:p-4 rounded-xl bg-gradient-to-r ${item.color} text-white shadow-lg`}
            >
              <item.icon className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6" />
            </div>
            <div>
              <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                {item.value}
              </p>
              <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">
                {item.title}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Achievements Section */}
      <div className="mb-6 sm:mb-10">
        <h2 className="text-lg sm:text-xl md:text-2xl font-semibold mb-4 sm:mb-6 flex flex-wrap items-center gap-2">
          🏆 Your Achievements
          <span className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">
            ({achievements.length} unlocked)
          </span>
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 md:gap-6">
          {achievements.map((achievement) => (
            <div
              key={achievement.title}
              className="rounded-2xl shadow-lg p-4 sm:p-5 md:p-6 text-center transition-all duration-300 hover:scale-105 hover:shadow-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700"
            >
              <div className="inline-flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full mb-3 sm:mb-4 shadow-lg">
                <achievement.icon className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 text-white" />
              </div>
              <h3 className="text-sm sm:text-base md:text-lg font-semibold text-gray-900 dark:text-white mb-1">
                {achievement.title}
              </h3>
              <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">
                {achievement.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Courses Section */}
      <div className="animate-fade-in-up">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4 sm:mb-6 gap-4">
          <div>
            <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 dark:text-white mb-1 sm:mb-2 flex items-center gap-2">
              <Zap className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 text-indigo-500" />
              Featured Courses
            </h2>
            <p className="text-xs sm:text-sm md:text-base text-gray-600 dark:text-gray-400">
              Discover our most popular and highly-rated courses
            </p>
          </div>
          <button className="w-full sm:w-auto px-4 sm:px-6 py-2 sm:py-3 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white rounded-lg font-medium transition-all shadow-lg hover:shadow-xl transform hover:scale-105 text-sm sm:text-base">
            View All Courses
          </button>
        </div>

        <div className="grid gap-3 sm:gap-4 md:gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {featuredCourses.map((course, index) => (
            <div
              key={course.title}
              className="animate-fade-in-up"
              style={{ animationDelay: `${0.4 + index * 0.1}s` }}
            >
              <div className="relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
                <CourseCard
                  course={{
                    title: course.title,
                    category: course.category,
                    thumbnail:
                      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3",
                    rating: course.rating,
                    students: course.students,
                    instructor: course.instructor,
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
