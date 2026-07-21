import Link from "next/link";

export default function SchoolLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="min-h-screen bg-gray-50">
      <section className="max-w-7xl mx-auto px-6 py-16">

        <Link
          href="/"
          className="text-blue-600 hover:underline font-medium"
        >
          ← Back to Home
        </Link>

        {children}

      </section>
    </main>
  );
}