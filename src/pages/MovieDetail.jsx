import { useEffect, useState, useCallback } from 'react';
import { useParams, Link } from 'react-router-dom';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';
import ReviewForm from '../components/ReviewForm';
import ReviewCard from '../components/ReviewCard';
import { MdStar, MdThumbUp, MdThumbDown, MdArrowBack } from 'react-icons/md';
import toast from 'react-hot-toast';

export default function MovieDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const [movie, setMovie] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchData = useCallback(async () => {
    try {
      const [movieData, reviewData] = await Promise.all([
        api.getMovie(id),
        api.getReviews(id),
      ]);
      setMovie(movieData);
      setReviews(reviewData.reviews);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    if (user) fetchData();
  }, [user, fetchData]);

  const handleLike = async () => {
    try {
      const res = await api.likeMovie(id);
      toast.success(res.message);
      fetchData();
    } catch (err) {
      toast.error(err.message);
    }
  };

  const handleDislike = async () => {
    try {
      const res = await api.dislikeMovie(id);
      toast.success(res.message);
      fetchData();
    } catch (err) {
      toast.error(err.message);
    }
  };

  if (!user) return <div className="error">Please sign in to view movie details.</div>;
  if (loading) return <div className="loading">Loading...</div>;
  if (!movie) return <div className="error">Movie not found.</div>;

  return (
    <div className="movie-detail">
      <Link to="/" className="back-link"><MdArrowBack /> Back to Movies</Link>

      <div className="movie-detail-header">
        <div className="movie-detail-poster">
          <img src={movie.posterUrl} alt={movie.title} />
        </div>
        <div className="movie-detail-info">
          <h1>{movie.title}</h1>
          <p className="movie-meta">{movie.year} &middot; Directed by {movie.director}</p>
          <div className="movie-genres">
            {movie.genre?.map((g) => (
              <span key={g} className="genre-tag">{g}</span>
            ))}
          </div>
          <p className="movie-plot">{movie.plot}</p>

          <div className="movie-detail-stats">
            <div className="stat-box">
              <MdStar className="icon-star" size={24} />
              <span className="stat-value">{movie.rating ? movie.rating.toFixed(1) : '—'}</span>
              <span className="stat-label">{movie.reviewCount || 0} reviews</span>
            </div>
          </div>

          <div className="like-actions">
            <button onClick={handleLike} className="btn btn-like">
              <MdThumbUp /> Like ({movie.likeCount || 0})
            </button>
            <button onClick={handleDislike} className="btn btn-dislike">
              <MdThumbDown /> Dislike ({movie.dislikeCount || 0})
            </button>
          </div>
        </div>
      </div>

      <div className="reviews-section">
        <ReviewForm movieId={id} onReviewAdded={fetchData} />

        <h3>Reviews ({reviews.length})</h3>
        {reviews.length === 0 ? (
          <p className="no-results">No reviews yet. Be the first!</p>
        ) : (
          reviews.map((review) => (
            <ReviewCard key={review.id} review={review} onDeleted={fetchData} />
          ))
        )}
      </div>
    </div>
  );
}
