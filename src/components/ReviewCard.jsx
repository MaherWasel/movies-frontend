import { MdStar, MdDelete } from 'react-icons/md';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

export default function ReviewCard({ review, onDeleted }) {
  const { user } = useAuth();
  const isOwner = user && user.uid === review.userId;

  const handleDelete = async () => {
    if (!confirm('Delete this review?')) return;
    try {
      await api.deleteReview(review.id);
      toast.success('Review deleted');
      onDeleted();
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <div className="review-card">
      <div className="review-header">
        <div className="review-author">
          <strong>{review.userName}</strong>
          <span className="review-date">
            {new Date(review.createdAt).toLocaleDateString()}
          </span>
        </div>
        <div className="review-rating">
          {[...Array(5)].map((_, i) => (
            <MdStar key={i} className={i < review.rating ? 'icon-star' : 'icon-empty'} />
          ))}
        </div>
      </div>
      <p className="review-text">{review.text}</p>
      {isOwner && (
        <button onClick={handleDelete} className="btn btn-danger btn-sm">
          <MdDelete /> Delete
        </button>
      )}
    </div>
  );
}
