import { Link } from 'react-router-dom';
import { MdStar, MdThumbUp, MdThumbDown } from 'react-icons/md';

export default function MovieCard({ movie }) {
  return (
    <Link to={`/movies/${movie.id}`} className="movie-card">
      <div className="movie-poster">
        <img src={movie.posterUrl} alt={movie.title} />
      </div>
      <div className="movie-info">
        <h3>{movie.title}</h3>
        <p className="movie-meta">{movie.year} &middot; {movie.director}</p>
        <div className="movie-genres">
          {movie.genre?.map((g) => (
            <span key={g} className="genre-tag">{g}</span>
          ))}
        </div>
        <div className="movie-stats">
          <span className="stat">
            <MdStar className="icon-star" />
            {movie.rating ? movie.rating.toFixed(1) : '—'}
          </span>
          <span className="stat">
            <MdThumbUp className="icon-like" />
            {movie.likeCount || 0}
          </span>
          <span className="stat">
            <MdThumbDown className="icon-dislike" />
            {movie.dislikeCount || 0}
          </span>
        </div>
      </div>
    </Link>
  );
}
