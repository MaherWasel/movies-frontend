import { useAuth } from '../context/AuthContext';
import { loginWithGoogle, logout } from '../services/firebase';
import { Link } from 'react-router-dom';
import { MdMovie } from 'react-icons/md';
import toast from 'react-hot-toast';

export default function Navbar() {
  const { user } = useAuth();

  const handleLogin = async () => {
    try {
      await loginWithGoogle();
      toast.success('Signed in!');
    } catch (err) {
      toast.error('Sign in failed');
    }
  };

  const handleLogout = async () => {
    await logout();
    toast.success('Signed out');
  };

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">
        <MdMovie size={28} />
        <span>MovieReview</span>
      </Link>
      <div className="navbar-actions">
        {user ? (
          <div className="user-info">
            <img src={user.photoURL} alt="" className="avatar" referrerPolicy="no-referrer" />
            <span className="user-name">{user.displayName}</span>
            <button onClick={handleLogout} className="btn btn-outline">Sign Out</button>
          </div>
        ) : (
          <button onClick={handleLogin} className="btn btn-primary">Sign in with Google</button>
        )}
      </div>
    </nav>
  );
}
