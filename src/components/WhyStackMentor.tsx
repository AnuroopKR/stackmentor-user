const reasons = [
  "Learn by doing, not just watching",
  "Practice with real developer tools",
  "Clean UI with fast performance",
  "Built for self-taught developers",
];

export default function WhyStackMentor() {
  return (
    <section className="py-20">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center text-green-700 mb-10">
          Why StackMentor?
        </h2>

        <div className="grid md:grid-cols-2 gap-8">
          {reasons.map((r, i) => (
            <div
              key={i}
              className="bg-white border border-green-100 rounded-xl p-6 shadow-sm"
            >
              <p className="text-gray-700 font-medium">{r}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
