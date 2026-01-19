const tracks = [
  "Web Development",
  "Backend & Databases (MongoDB)",
  "Full Stack Development",
  "Interview Preparation",
];

export default function LearningTracks() {
  return (
    <section className="bg-[#f6fbf7] py-20">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center text-green-700 mb-10">
          Learning Tracks
        </h2>

        <div className="grid md:grid-cols-4 gap-6">
          {tracks.map((track, i) => (
            <div
              key={i}
              className="bg-white rounded-xl p-6 text-center border border-green-100 shadow-sm"
            >
              <p className="font-semibold text-gray-700">{track}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
