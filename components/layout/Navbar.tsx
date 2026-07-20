export default function Navbar() {
  return (
    <nav className="w-full bg-white shadow-md">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        <h1 className="text-2xl font-bold text-green-600">
          🌿 BioLogical
        </h1>

        <div className="flex gap-6 text-gray-700 font-medium">
          <a href="#">Learn</a>
          <a href="#">Practice</a>
          <a href="#">Research</a>
          <a href="#">About</a>
        </div>
      </div>
    </nav>
  );
}