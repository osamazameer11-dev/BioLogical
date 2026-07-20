import Navbar from "../components/layout/Navbar";
import JourneyCards from "../components/home/JourneyCards";
export default function Home() {
  return (
    <main className="min-h-screen bg-white text-gray-900">

<Navbar />
      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center text-center px-6 py-24 bg-gradient-to-b from-green-50 to-white">

        <h1 className="text-6xl font-extrabold text-green-700">
          BioLogical
        </h1>

        <p className="mt-6 text-2xl text-gray-700 max-w-3xl">
          Where Biology Makes Sense Through the Lens of Evolution
        </p>

        <div className="mt-10 flex gap-4">
          <button className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-xl text-lg font-semibold">
            Explore Notes
          </button>

          <button className="border-2 border-green-600 text-green-700 px-8 py-3 rounded-xl text-lg font-semibold hover:bg-green-50">
            Start Learning
          </button>
        </div>
      </section>
   <JourneyCards />  


      {/* Categories */}
      <section className="py-20 px-8">

        <h2 className="text-4xl font-bold text-center mb-12">
          Explore BioLogical
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">

          <div className="p-8 rounded-2xl shadow-lg border">
            <h3 className="text-2xl font-bold">📚 B.Sc. Notes</h3>
            <p className="mt-3 text-gray-600">
              Comprehensive undergraduate biology notes.
            </p>
          </div>

          <div className="p-8 rounded-2xl shadow-lg border">
            <h3 className="text-2xl font-bold">🎓 M.Sc. Notes</h3>
            <p className="mt-3 text-gray-600">
              Advanced life science concepts and study material.
            </p>
          </div>

          <div className="p-8 rounded-2xl shadow-lg border">
            <h3 className="text-2xl font-bold">🧬 CSIR-NET</h3>
            <p className="mt-3 text-gray-600">
              Complete preparation resources for CSIR-NET Life Sciences.
            </p>
          </div>

          <div className="p-8 rounded-2xl shadow-lg border">
            <h3 className="text-2xl font-bold">📝 MCQs</h3>
            <p className="mt-3 text-gray-600">
              Topic-wise multiple choice questions with explanations.
            </p>
          </div>

          <div className="p-8 rounded-2xl shadow-lg border">
            <h3 className="text-2xl font-bold">📄 PYQs</h3>
            <p className="mt-3 text-gray-600">
              Previous year questions for competitive exams.
            </p>
          </div>

          <div className="p-8 rounded-2xl shadow-lg border">
            <h3 className="text-2xl font-bold">🔬 Research</h3>
            <p className="mt-3 text-gray-600">
              Research articles, protocols, and dissertation resources.
            </p>
          </div>

        </div>
      </section>

      {/* Footer */}
      <footer className="bg-green-700 text-white text-center py-8">
        <h3 className="text-2xl font-bold">BioLogical</h3>
        <p className="mt-2">
          Founded by OZ
        </p>
        <p className="mt-2 text-sm">
          © 2026 BioLogical. All Rights Reserved.
        </p>
      </footer>

    </main>
  );
}