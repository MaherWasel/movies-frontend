import { useEffect, useState } from 'react';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';
import MovieCard from '../components/MovieCard';
import { MdSearch } from 'react-icons/md';

export default function Home() {
  const { user } = useAuth();
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState('');

  useEffect(() => {
    if (!user) return;
    setLoading(true);
    api.getMovies()
      .then((data) => setMovies(data.movies))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [user]);

  if (!user) {
    return (
      <div className="hero">
        <h1>Welcome to MovieReview</h1>
        <p>Sign in with Google to browse movies, write reviews, and share your opinions.</p>
      </div>
    );
  }

  if (loading) return <div className="loading">Loading movies...</div>;
  if (error) return <div className="error">Error: {error}</div>;

  const filtered = movies.filter((m) =>
    m.title.toLowerCase().includes(search.toLowerCase()) ||
    m.director.toLowerCase().includes(search.toLowerCase()) ||
    m.genre?.some((g) => g.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="home">
      <div className="search-bar">
        <MdSearch size={20} />
        <input
          type="text"
          placeholder="Search movies by title, director, or genre..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>
      <div className="movies-grid">
        {filtered.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
      {filtered.length === 0 && <p className="no-results">No movies found.</p>}
    </div>
  );
}
