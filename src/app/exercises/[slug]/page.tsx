type PageProps = {
  params: {
    slug: string;
  };
};

const questionsData: Record<
  string,
  { question: string; difficulty: string }[]
> = {
  "javascript-variables": [
    {
      question: "What is a variable in JavaScript?",
      difficulty: "Beginner",
    },
    {
      question: "Difference between var, let, and const?",
      difficulty: "Beginner",
    },
  ],
  "mongodb-find-queries": [
    {
      question: "How do you find all documents in a collection?",
      difficulty: "Beginner",
    },
    {
      question: "How to filter documents using conditions?",
      difficulty: "Beginner",
    },
    {
      question: "What is projection in MongoDB?",
      difficulty: "Intermediate",
    },
  ],
};

export default async function QuestionsPage({
  params,
}: {
  params: { slug: string };
}) {
  const { slug } = await params;
  const questions = questionsData[slug] || [];
  const title = slug
    ? slug.replace(/-/g, " ")
    : "Exercise Questions";

  return (
    <main className="min-h-screen bg-[#f6fbf7] py-16">
      <div className="max-w-5xl mx-auto px-6">

        {/* HEADER */}
        <div className="mb-14">
          <span className="inline-block bg-green-100 text-green-700 px-4 py-1 rounded-full text-sm font-medium mb-4">
            Exercise
          </span>

          <h1 className="text-4xl font-bold text-green-700 capitalize mb-3">
            {title}
          </h1>

          <p className="text-gray-600 max-w-2xl">
            Solve the following questions to strengthen your understanding.
            Each question is designed to help you learn by doing.
          </p>
        </div>

        {/* QUESTIONS */}
        <div className="space-y-6">
          {questions.map((q, index) => (
            <div
              key={index}
              className="group bg-white border border-green-100 rounded-2xl p-6 shadow-sm hover:shadow-lg transition"
            >
              <div className="flex items-start justify-between gap-4 mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-green-600 text-white flex items-center justify-center font-bold">
                    {index + 1}
                  </div>

                  <h3 className="text-lg font-semibold text-gray-800">
                    {q.question}
                  </h3>
                </div>

                <span
                  className={`text-xs font-semibold px-3 py-1 rounded-full
                    ${
                      q.difficulty === "Beginner"
                        ? "bg-emerald-100 text-emerald-700"
                        : q.difficulty === "Intermediate"
                        ? "bg-yellow-100 text-yellow-700"
                        : "bg-red-100 text-red-700"
                    }
                  `}
                >
                  {q.difficulty}
                </span>
              </div>

              <div className="flex justify-end">
                <button className="bg-green-600 text-white px-6 py-2 rounded-xl font-semibold hover:bg-green-700 transition group-hover:scale-[1.02]">
                  Solve Question →
                </button>
              </div>
            </div>
          ))}

          {questions.length === 0 && (
            <div className="text-center bg-white p-10 rounded-xl border border-green-100">
              <p className="text-gray-500">
                No questions available for this exercise.
              </p>
            </div>
          )}
        </div>

      </div>
    </main>
  );
}
