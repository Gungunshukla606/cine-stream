import { useState, useEffect } from "react";
import useDebounce from "../hooks/useDebounce";
import MovieCard from "../components/MovieCard";
import SearchBar from "../components/SearchBar";
import MoodMatcher from "../components/MoodMatcher";

const API_KEY = import.meta.env.VITE_TMDB_KEY;

export default function Home() {
  const [movies, setMovies] = useState([]);
  const [page, setPage] = useState(1);
  const [query, setQuery] = useState("");
  const debouncedQuery = useDebounce(query, 500);
  console.log("Actual Query:", query);
  console.log("Debounced Query:", debouncedQuery);

  const fetchMovies = async () => {
    const url = debouncedQuery
      ? `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=${debouncedQuery}&page=${page}`
      : `https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}&page=${page}`;

    const res = await fetch(url);
    const data = await res.json();

    setMovies((prev) =>
      page === 1 ? data.results : [...prev, ...data.results],
    );
  };

  useEffect(() => {
    setPage(1);
  }, [debouncedQuery]);

  useEffect(() => {
    fetchMovies();
  }, [page, debouncedQuery]);

  // Infinite Scroll
  useEffect(() => {
    const handleScroll = () => {
      if (
        window.innerHeight + document.documentElement.scrollTop + 1 >=
        document.documentElement.scrollHeight
      ) {
        setPage((prev) => prev + 1);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div>
      <h1>Cine-Stream 🎬</h1>

      <MoodMatcher setQuery={setQuery} />
      <SearchBar query={query} setQuery={setQuery} />

      <div className="grid">
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </div>
  );
}
