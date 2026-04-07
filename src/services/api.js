import { getToken } from './firebase';

const BASE_URL = import.meta.env.VITE_API_GATEWAY_URL;

async function request(method, path, body = null) {
  const token = await getToken();
  const headers = {
    'Content-Type': 'application/json',
  };
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const options = { method, headers };
  if (body) {
    options.body = JSON.stringify(body);
  }

  const res = await fetch(`${BASE_URL}${path}`, options);
  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.error || 'Request failed');
  }

  return data;
}

export const api = {
  getMovies: () => request('GET', '/movies'),
  getMovie: (id) => request('GET', `/movies/${id}`),
  getReviews: (movieId) => request('GET', `/reviews?movieId=${movieId}`),
  addReview: (movieId, text, rating) => request('POST', '/reviews', { movieId, text, rating }),
  deleteReview: (id) => request('DELETE', `/reviews/${id}`),
  likeMovie: (id) => request('POST', `/movies/${id}/like`),
  dislikeMovie: (id) => request('POST', `/movies/${id}/dislike`),
};
