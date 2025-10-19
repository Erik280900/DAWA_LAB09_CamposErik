// app/galeria/components/SearchBar.jsx
"use client";

import { useState, useEffect } from "react";
import axios from "axios";
import MovieList from "./MovieList";

export default function SearchBar() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);

  useEffect(() => {
    if (query.length < 3) return;

    const fetchMovies = async () => {
      const API_KEY = "f1def80d";
      const URL = `https://www.omdbapi.com/?apikey=${API_KEY}&s=${query}`;
      const { data } = await axios.get(URL);
      setResults(data.Search || []);
    };

    fetchMovies();
  }, [query]);

  return (
    <div className="bg-[#1c1c1e] p-6 rounded-2xl shadow-[0_4px_30px_rgba(0,0,0,0.5)]">
      <input
        type="text"
        placeholder="Buscar películas o series..."
        className="w-full p-3 rounded-xl bg-[#2c2c2e] text-white placeholder-gray-500 outline-none focus:ring-2 focus:ring-[#007aff] transition-all"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      {query.length >= 3 && (
        <div className="mt-6">
          <h2 className="text-xl font-semibold mb-3 text-gray-300">
            Resultados (CSR)
          </h2>
          <MovieList movies={results} />
        </div>
      )}
    </div>
  );
}
