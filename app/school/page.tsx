import SubjectCard from "@/components/school/SubjectCard";
import SchoolHeader from "@/components/school/SchoolHeader";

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

      <section className="max-w-7xl mx-auto px-6 py-16">

       

      <SchoolHeader
  title="School Learning Portal 📘"
  description="Welcome to the School section of BioLogical. Here you'll find comprehensive study material, interactive quizzes, notes, practice questions and video lectures for every subject."
/>  

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-14">

          {subjects.map((subject) => (

        <SubjectCard
  key={subject.id}
  title={subject.title}
  description={subject.description}
  icon={subject.icon}
  href={subject.href}
/>   

          ))}

        </div>

      </section>

  );
}