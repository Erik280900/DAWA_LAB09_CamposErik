// app/galeria/page.jsx
import axios from "axios";
import MovieList from "./components/MovieList";
import SearchBar from "./components/SearchBar";

export const dynamic = "force-dynamic";

export default async function GaleriaPage() {
  const API_KEY = "f1def80d"; // tu apikey
  const URL = `https://www.omdbapi.com/?apikey=${API_KEY}&s=marvel`;

  const { data } = await axios.get(URL);
  const movies = data.Search || [];

  return (
    <main className="min-h-screen bg-black text-white px-8 py-10 font-[system-ui]">
      <header className="mb-10 text-center">
        <h1 className="text-5xl font-semibold tracking-tight mb-3">
          🍿 Galería Apple TV+
        </h1>
        <p className="text-gray-400 text-lg">Explora películas y series con estilo Apple</p>
      </header>

      {/* Sección de búsqueda (CSR) */}
      <section className="mb-10">
        <SearchBar />
      </section>

      {/* Lista inicial SSR */}
      <section>
        <h2 className="text-2xl font-semibold mb-4 text-gray-300">
          Populares (SSR)
        </h2>
        <MovieList movies={movies} />
      </section>
    </main>
  );
}
