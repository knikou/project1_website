import Navbar from "@/components/Navbar";
export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex flex-col items-center justify-center min-h-screen p-4">
        <h1 className="text-4xl font-bold mb-4">Welcome to My Portfolio</h1>
        <p className="text-lg">Built with Next.js and Tailwind CSS</p>
      </main>
    </>
  );
}
