import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-blue-600 text-white shadow-md">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-8 py-4">
        <Link href="/" className="text-2xl font-bold">
          Learning Hub
        </Link>

        <div className="flex items-center gap-8 text-lg">
          <Link href="/" className="hover:text-gray-200 transition">
            Home
          </Link>

          <Link href="/enrollments" className="hover:text-gray-200 transition">
            My Enrollments
          </Link>
        </div>
      </div>
    </nav>
  );
}
