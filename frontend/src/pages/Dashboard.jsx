import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Dashboard = () => {
  const { user } = useAuth();

  return (
    <div className="container">
      <div className="card">
        <h2>Dashboard</h2>
        <p>Welcome, {user?.name}</p>
        <p>Role: {user?.role}</p>

        {user?.role === 'admin' ? (
          <p>
            Go to <Link to="/admin">Admin Panel</Link> to manage complaints.
          </p>
        ) : (
          <div>
            <p>
              <Link to="/complaints/new">Create Complaint</Link>
            </p>
            <p>
              <Link to="/complaints/my">My Complaints</Link>
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
