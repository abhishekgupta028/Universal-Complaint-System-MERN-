import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <Link to="/dashboard" style={{ color: '#fff', textDecoration: 'none', fontWeight: 700 }}>
          Universal Complaint System
        </Link>

        <div className="nav-links">
          {isAuthenticated && <span style={{ color: '#fff', opacity: 0.9 }}>Role: {user?.role}</span>}

          {!isAuthenticated && <Link to="/login">Login</Link>}
          {!isAuthenticated && <Link to="/register">Register</Link>}

          {isAuthenticated && <Link to="/dashboard">Dashboard</Link>}

          {isAuthenticated && user?.role === 'student' && (
            <>
              <Link to="/complaints/new">Create Complaint</Link>
              <Link to="/complaints/my">My Complaints</Link>
            </>
          )}

          {isAuthenticated && user?.role === 'admin' && <Link to="/admin">Admin Panel</Link>}

          {isAuthenticated && <button onClick={handleLogout}>Logout</button>}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
