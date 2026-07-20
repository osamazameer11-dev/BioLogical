import Link from "next/link";

const subjects = [
 {
  id: 1,
  title: "Biology",
  description: "Explore life sciences from fundamentals to advanced concepts.",
  icon: "🧬",
  href: "/school/biology",
},
 {
  id: 2,
  title: "Physics",
  description: "Master mechanics, electricity, optics and modern physics.",
  icon: "⚛️",
  href: "/school/physics",
},
  {
  id: 3,
  title: "Chemistry",
  description: "Study organic, inorganic and physical chemistry.",
  icon: "🧪",
  href: "/school/chemistry",
},
 {
  id: 4,
  title: "Mathematics",
  description: "Strengthen algebra, calculus, geometry and statistics.",
  icon: "📐",
  href: "/school/mathematics",
},
];

export default function SchoolPage() {
  return (
    <main className="min-h-screen bg-gray-50">
      <section className="max-w-7xl mx-auto px-6 py-16">

        <Link
          href="/"
          className="text-blue-600 hover:underline font-medium"
        >
          ← Back to Home
        </Link>

        <h1 className="text-5xl font-bold text-gray-900 mt-8">
          School Learning Portal 📘
        </h1>

        <p className="mt-5 text-lg text-gray-600 max-w-3xl">
          Welcome to the School section of BioLogical. Here you'll find
          comprehensive study material, interactive quizzes, notes,
          practice questions and video lectures for every subject.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-14">

          {subjects.map((subject) => (

            <Link
  href={subject.href}
  key={subject.id}
              key={subject.id}
              className="bg-white rounded-2xl p-8 shadow-md border border-gray-200 hover:shadow-xl hover:-translate-y-2 transition-all duration-300 cursor-pointer"
            >

              <div className="text-5xl">
                {subject.icon}
              </div>

              <h2 className="text-3xl font-bold mt-5 text-gray-900">
                {subject.title}
              </h2>

              <p className="mt-3 text-gray-600">
                {subject.description}
              </p>

            </Link>

          ))}

        </div>

      </section>
    </main>
  );
}