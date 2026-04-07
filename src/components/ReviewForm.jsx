import { useState } from 'react';
import { MdStar, MdStarBorder } from 'react-icons/md';
import { api } from '../services/api';
import toast from 'react-hot-toast';

export default function ReviewForm({ movieId, onReviewAdded }) {
  const [text, setText] = useState('');
  const [rating, setRating] = useState(0);
  const [hoveredRating, setHoveredRating] = useState(0);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!text.trim() || rating === 0) {
      toast.error('Please write a review and select a rating');
      return;
    }

    setSubmitting(true);
    try {
      await api.addReview(movieId, text.trim(), rating);
      toast.success('Review added!');
      setText('');
      setRating(0);
      onReviewAdded();
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="review-form">
      <h3>Write a Review</h3>
      <div className="star-rating">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            className="star-btn"
            onMouseEnter={() => setHoveredRating(star)}
            onMouseLeave={() => setHoveredRating(0)}
            onClick={() => setRating(star)}
          >
            {star <= (hoveredRating || rating) ? (
              <MdStar size={28} className="icon-star" />
            ) : (
              <MdStarBorder size={28} />
            )}
          </button>
        ))}
        <span className="rating-text">{rating > 0 ? `${rating}/5` : ''}</span>
      </div>
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="What did you think of this movie?"
        rows={4}
        className="review-textarea"
      />
      <button type="submit" className="btn btn-primary" disabled={submitting}>
        {submitting ? 'Submitting...' : 'Submit Review'}
      </button>
    </form>
  );
}
