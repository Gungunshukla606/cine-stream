import { useState, useEffect } from "react";

export default function MovieCard({ movie }) {
  const [isFav, setIsFav] = useState(false);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("favorites")) || [];
    setIsFav(stored.some((item) => item.id === movie.id));
  }, [movie.id]);

  const toggleFavorite = () => {
    let stored = JSON.parse(localStorage.getItem("favorites")) || [];

    if (isFav) {
      stored = stored.filter((item) => item.id !== movie.id);
    } else {
      stored.push(movie);
    }

    localStorage.setItem("favorites", JSON.stringify(stored));
    setIsFav(!isFav);
  };

  return (
    <div className="card">
      <img
        src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
        alt={movie.title}
        loading="lazy"
      />

      <h3>{movie.title}</h3>
      <p>{movie.release_date?.slice(0, 4)}</p>
      <p>⭐ {movie.vote_average}</p>

      <button onClick={toggleFavorite}>{isFav ? "❤️" : "🤍"}</button>
    </div>
  );
}
