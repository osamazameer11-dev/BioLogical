import Link from "next/link";
import { journeys } from "../../data/journeys";

export default function JourneyCards() {



 return (
  <section className="py-20 bg-white">

    <h2 className="text-4xl font-bold text-center">
      Choose Your Journey
    </h2>

  <div className="mt-10 max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

  {journeys.map((journey) => (
    <Link
    key={journey.id}
    href={journey.href}
    className="rounded-2xl border border-gray-200 bg-white p-6 shadow-md hover:shadow-xl hover:-translate-y-2 transition-all duration-300 cursor-pointer"  
    >
    <div className="text-4xl mb-4">
  {journey.icon}
</div> 
      <h3 className="text-2xl font-semibold">
        {journey.title}
      </h3>

      <p className="mt-2 text-gray-600">
        {journey.subtitle}
      </p>
    </Link>
  ))}

</div>

  </section>
);
}