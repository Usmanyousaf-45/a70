// src/app/page.tsx
export default function Home() {
  return (
    <main className="bg-black text-white min-h-screen flex flex-col items-center justify-center">
      <h1 className="text-5xl font-bold">Captured Moments</h1>
      <p className="mt-4 max-w-lg text-gray-400 text-center">
        A journey through my lens. Explore portraits, landscapes, and special moments frozen in time.
      </p>
      <a href="/gallery" className="mt-6 px-6 py-3 bg-yellow-500 text-black rounded-lg hover:bg-yellow-600">
        View Gallery
      </a>
    </main>
  );
}
