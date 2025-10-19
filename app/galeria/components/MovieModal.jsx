// app/galeria/components/MovieModal.jsx
"use client";

import { useEffect, useState } from "react";
import axios from "axios";

export default function MovieModal({ movie, onClose }) {
  const [details, setDetails] = useState(null);

  useEffect(() => {
    const fetchDetails = async () => {
      const API_KEY = "f1def80d";
      const URL = `https://www.omdbapi.com/?apikey=${API_KEY}&i=${movie.imdbID}`;
      const { data } = await axios.get(URL);
      setDetails(data);
    };
    fetchDetails();
  }, [movie]);

  if (!details) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-80 backdrop-blur-sm flex items-center justify-center z-50 px-4">
      <div className="relative bg-[#1c1c1e] rounded-2xl p-6 max-w-4xl w-full shadow-[0_0_40px_rgba(0,0,0,0.6)] text-white">
        <button
          onClick={onClose}
          className="absolute top-3 right-4 text-gray-400 hover:text-white text-xl"
        >
          ✖
        </button>
        <div className="flex flex-col md:flex-row gap-6">
          <img
            src={details.Poster}
            alt={details.Title}
            className="w-60 h-80 object-cover rounded-xl shadow-md"
          />
          <div className="flex flex-col justify-center">
            <h2 className="text-3xl font-semibold mb-2">{details.Title}</h2>
            <p className="text-gray-400 mb-4">
              {details.Year} • {details.Genre} • {details.Runtime}
            </p>
            <p className="text-sm text-gray-300 mb-4 leading-relaxed">{details.Plot}</p>
            <p><span className="text-[#007aff] font-semibold">Director:</span> {details.Director}</p>
            <p><span className="text-[#007aff] font-semibold">Actores:</span> {details.Actors}</p>
            <p><span className="text-[#007aff] font-semibold">IMDB:</span> ⭐ {details.imdbRating}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
