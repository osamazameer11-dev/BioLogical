import Link from "next/link";

export default function BiologyPage() {
  return (
    <main className="min-h-screen bg-gray-50">
      <section className="max-w-7xl mx-auto px-6 py-16">

        <Link
          href="/school"
          className="text-blue-600 hover:underline font-medium"
        >
          ← Back to School
        </Link>

        <h1 className="text-5xl font-bold text-gray-900 mt-8">
          Biology 🧬
        </h1>

        <p className="mt-5 text-lg text-gray-600 max-w-3xl">
          Welcome to the Biology section of BioLogical.
          Soon this page will contain notes, diagrams, MCQs,
          PYQs, quizzes, animations and video lectures.
        </p>

      </section>
    </main>
  );
}