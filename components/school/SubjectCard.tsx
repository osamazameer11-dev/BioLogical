import Link from "next/link";

type SubjectCardProps = {
  title: string;
  description: string;
  icon: string;
  href: string;
};

export default function SubjectCard({
  title,
  description,
  icon,
  href,
}: SubjectCardProps) {
  return (
    <Link
      href={href}
      className="bg-white rounded-xl shadow-md p-6 hover:shadow-xl transition duration-300 border border-gray-200"
    >
      <div className="text-5xl mb-4">{icon}</div>

      <h2 className="text-2xl font-semibold text-gray-800 mb-2">
        {title}
      </h2>

      <p className="text-gray-600">
        {description}
      </p>
    </Link>
  );
}