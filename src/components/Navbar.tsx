import Link from "next/link";
export default function Navbar() {
  return (
    <nav className="bg-gray-800 text-white p-4 flex justify-center space-x-8">
      <Link href="/" className="hover:text-gray-300">Home</Link>
      <Link href="/about" className="hover:text-gray-300">About</Link>
      <Link href="/projects" className="hover:text-gray-300">Projects</Link>
      <Link href="/contact" className="hover:text-gray-300">Contact</Link>
    </nav>
  );
}
