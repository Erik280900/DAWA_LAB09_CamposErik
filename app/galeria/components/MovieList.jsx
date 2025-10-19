// app/galeria/components/MovieList.jsx
"use client";

import { useState } from "react";
import MovieModal from "./MovieModal";

export default function MovieList({ movies }) {
  const [selectedMovie, setSelectedMovie] = useState(null);

  return (
    <>
      <div className="grid gap-6 grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
        {movies.map((movie) => (
          <div
            key={movie.imdbID}
            onClick={() => setSelectedMovie(movie)}
            className="bg-[#1c1c1e] rounded-2xl overflow-hidden cursor-pointer hover:scale-105 hover:shadow-[0_0_25px_rgba(0,122,255,0.4)] transition-transform duration-300"
          >
            <img
              src={movie.Poster !== "N/A" ? movie.Poster : "/noimage.jpg"}
              alt={movie.Title}
              className="w-full h-64 object-cover"
            />
            <div className="p-3 text-center">
              <h3 className="font-semibold text-white truncate">{movie.Title}</h3>
              <p className="text-gray-400 text-sm">{movie.Year}</p>
            </div>
          </div>
        ))}
      </div>

      {selectedMovie && (
        <MovieModal movie={selectedMovie} onClose={() => setSelectedMovie(null)} />
      )}
    </>
  );
}
