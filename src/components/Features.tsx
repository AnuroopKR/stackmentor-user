import Link from "next/link";
type Features={
    title:string;
    desc:string;
    link?:string;
}
const features = [
  {
    title: "Online Code Compiler",
    desc: "Run and test code instantly in multiple programming languages.",
    link:"/compilers/compiler"
  },
    {
    title: "MongoDB Playground",
    desc: "Practice real MongoDB queries with live database environments.",
    link:"/compilers/mongodb"
  },
  {
    title: "MongoDB Exercise",
    desc: "Practice real MongoDB queries with live database environments.",
    link:"/exercises"
  },
  {
    title: "Structured Learning Paths",
    desc: "Step-by-step guidance from beginner to advanced levels.",
  },
  {
    title: "Real-world Projects",
    desc: "Build practical projects that reflect real developer work.",
  },
  {
    title: "Beginner Friendly",
    desc: "Clear explanations designed for self-taught learners.",
  },
];

export default function Features() {
  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center text-green-700 mb-12">
          Platform Features
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((f:Features, i) => (
            <Link href={f.link||""}
            key={i}>
            <div
              
              className="bg-white border border-green-100 rounded-2xl p-6 shadow-sm hover:shadow-md transition"
            >
              <h3 className="text-xl font-semibold text-green-600 mb-3">
                {f.title}
              </h3>
              <p className="text-gray-600">{f.desc}</p>
            </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
