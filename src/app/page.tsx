import { bio } from "@/content/bio";

export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center px-6">
      <div className="max-w-xl text-center">
        <h1 className="font-serif text-4xl md:text-6xl">{bio.name}</h1>
        <p className="mt-4 text-base text-black/60 md:text-lg">{bio.title}</p>
      </div>
    </main>
  );
}
