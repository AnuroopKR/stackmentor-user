export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1555949963-aa79dcee981c')",
      }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-green-900/70" />

      <div className="relative max-w-7xl mx-auto px-6 py-32 grid md:grid-cols-2 gap-16 items-center text-white">
        
        <div>
          <h1 className="text-5xl md:text-6xl font-extrabold mb-6">
            Learn. Practice.
            <br />
            <span className="text-green-200">Build.</span>
          </h1>

          <p className="text-lg text-green-100 max-w-xl mb-8">
            Learn programming hands-on with an online compiler and MongoDB
            playground built for real developers.
          </p>

          <div className="flex gap-4">
            <button className="bg-white text-green-700 px-8 py-4 rounded-xl font-semibold hover:bg-green-100 transition">
              Start Learning
            </button>

            <button className="border border-white px-8 py-4 rounded-xl font-semibold hover:bg-white/10 transition">
              Try Online Compiler
            </button>
          </div>
        </div>

        {/* RIGHT – CODE CARD */}
        <div className="hidden md:block">
          <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl shadow-2xl p-6">
            <pre className="text-sm text-green-100 font-mono leading-relaxed">
{`// MongoDB Playground
db.users.insertOne({
  name: "Anuroop",
  role: "Learner",
  stack: ["JS", "MongoDB"],
  active: true
});

// ✔ Inserted successfully`}
            </pre>
          </div>
        </div>

      </div>
    </section>
  );
}
