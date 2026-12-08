import navbar from "@/components/layout/navbar";

export default function Home() {
  return (
    <>
      <navbar />
      <main className="min-h-screen flex items-center justify-center">
        <h1 className="text-5xl font-bold">
          My Portfolio
        </h1>
      </main>
    </>
  );
}