import Navbar from "@/components/Navbar";

export default function About() {
  return (
    <>
      <Navbar />
      <main className="flex flex-col items-center justify-center min-h-screen p-4">
        <h1 className="text-4xl font-bold mb-4">About Me</h1>
        <p className="text-lg max-w-2xl text-center">
          I am an aspiring IT Engineer passionate about building solutions across all domains of technology.
        </p>
      </main>
    </>
  );
}

