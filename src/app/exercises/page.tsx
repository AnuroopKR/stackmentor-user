import Link from "next/link";

const exercises = [
  {
    title: "JavaScript Variables",
    topic: "JavaScript",
    difficulty: "Beginner",
    description: "Learn how to declare and use variables in JavaScript.",
  },
  {
    title: "MongoDB Find Queries",
    topic: "MongoDB",
    difficulty: "Beginner",
    description: "Practice basic MongoDB find operations.",
  },
  {
    title: "REST API Design",
    topic: "Backend",
    difficulty: "Intermediate",
    description: "Design clean REST APIs using Node.js.",
  },
  {
    title: "Aggregation Pipeline",
    topic: "MongoDB",
    difficulty: "Advanced",
    description: "Work with MongoDB aggregation pipelines.",
  },
];

export default function ExercisesPage() {
  return (
    <main className="min-h-screen bg-[#f6fbf7] py-20">
      <div className="max-w-7xl mx-auto px-6">
        {/* Page Header */}
        <div className="mb-14 text-center">
          <h1 className="text-4xl font-bold text-green-700 mb-4">
            Practice Exercises
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Improve your skills with hands-on coding exercises across
            JavaScript, Backend, and MongoDB.
          </p>
        </div>

        {/* Exercise Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {exercises.map((ex, index) => (
            <Link
              href={"/exercises/javascript-variables"}
              key={index}
            >
              <div className="bg-white rounded-2xl border border-green-100 shadow-sm hover:shadow-md transition p-6 flex flex-col">
                {/* Tags */}
                <div className="flex gap-2 mb-4">
                  <span className="text-xs font-medium bg-green-100 text-green-700 px-3 py-1 rounded-full">
                    {ex.topic}
                  </span>

                  <span
                    className={`text-xs font-medium px-3 py-1 rounded-full
                    ${
                      ex.difficulty === "Beginner"
                        ? "bg-emerald-100 text-emerald-700"
                        : ex.difficulty === "Intermediate"
                          ? "bg-yellow-100 text-yellow-700"
                          : "bg-red-100 text-red-700"
                    }
                  `}
                  >
                    {ex.difficulty}
                  </span>
                </div>

                {/* Content */}
                <h3 className="text-xl font-semibold text-gray-800 mb-2">
                  {ex.title}
                </h3>

                <p className="text-gray-600 mb-6 flex-grow">{ex.description}</p>

                {/* Action */}
                <button className="mt-auto bg-green-600 text-white py-3 rounded-xl font-semibold hover:bg-green-700 transition">
                  Start Exercise
                </button>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
