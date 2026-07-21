type SchoolHeaderProps = {
  title: string;
  description: string;
};

export default function SchoolHeader({
  title,
  description,
}: SchoolHeaderProps) {
  return (
    <header className="mb-14">
      <h1 className="text-5xl font-bold text-gray-900">
        {title}
      </h1>

      <p className="mt-5 text-lg text-gray-600 max-w-3xl">
        {description}
      </p>
    </header>
  );
}