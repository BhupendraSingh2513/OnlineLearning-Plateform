import React from 'react'
import CourseCard from './layout/CourseCard'

export const Home = () => {
  return (
    <>
      <h2 className="text-2xl font-semibold mb-4">Welcome Back!</h2>
      <p className="mb-8 text-gray-600 dark:text-gray-400">
        Continue learning and track your progress.
      </p>

      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {[1, 2, 3, 4, 5, 6].map((course) => (
          <CourseCard 
            key={course} 
            course={{
              title: `Course ${course}`,
              category: "Programming",
              thumbnail: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3",
              rating: 4.5,
              students: 1200
            }} 
          />
        ))}
      </div>
    </>
  )
}
