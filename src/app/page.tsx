import React from 'react'

const Page = () => {
  return (
    <div className="bg-slate-100 dark:bg-slate-800 min-h-screen flex flex-col items-center justify-center p-8">
      {/* Centered Image */}
      <img
        className="w-48 h-48 rounded-full mb-10 object-cover"
        src="/hero.jpg"
        alt="Hero"
      />

      {/* Text Below Image */}
      <figure className="text-center space-y-4">
        <blockquote>
          <p className="text-lg font-medium">
            “Tailwind CSS is the only framework that I've seen scale
            on large teams. It’s easy to customize, adapts to any design,
            and the build size is tiny.”
          </p>
        </blockquote>
        <figcaption className="font-medium">
          <div className="text-sky-500 dark:text-sky-400">
            Areeba
          </div>
          <div className="text-slate-700 dark:text-slate-500">
            Staff Engineer, Algolia
          </div>
        </figcaption>
      </figure>
    </div>
  )
}

export default Page
