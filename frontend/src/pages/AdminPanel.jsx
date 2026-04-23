import { useEffect, useState } from 'react';
import api from '../api/axios';

const STATUS_OPTIONS = ['Pending', 'In Progress', 'Resolved'];
const SERVER_BASE_URL = 'http://localhost:5000';
const TABS = {
  pending: 'Pending Complaints',
  'in-progress': 'In Progress Complaints',
  resolved: 'Resolved Complaints'
};

const AdminPanel = () => {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState('pending');

  const fetchComplaints = async (tab = activeTab) => {
    try {
      setLoading(true);
      const response = await api.get(`/complaints?status=${tab}`);
      setComplaints(response.data?.complaints || []);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch all complaints');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchComplaints(activeTab);
  }, [activeTab]);

  const updateStatus = async (id, status) => {
    try {
      await api.put(`/complaints/${id}/status`, { status });
      fetchComplaints(activeTab);
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to update status');
    }
  };

  const assignComplaint = async (id) => {
    const assignedTo = window.prompt('Assign to (name/email):');

    if (!assignedTo) {
      return;
    }

    try {
      await api.put(`/complaints/${id}/assign`, { assignedTo });
      fetchComplaints(activeTab);
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to assign complaint');
    }
  };

  const deleteComplaint = async (id) => {
    const confirmed = window.confirm('Are you sure you want to delete this complaint? This action cannot be undone.');

    if (!confirmed) {
      return;
    }

    try {
      await api.delete(`/complaints/${id}`);
      fetchComplaints(activeTab);
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to delete complaint');
    }
  };

  return (
    <div className="container">
      <div className="card">
        <h2>Admin Panel</h2>

        <div className="row" style={{ marginBottom: '12px' }}>
          {Object.entries(TABS).map(([tabKey, label]) => (
            <button
              key={tabKey}
              onClick={() => setActiveTab(tabKey)}
              style={{
                background: activeTab === tabKey ? '#1e40af' : '#1d4ed8'
              }}
            >
              {label}
            </button>
          ))}
        </div>

        {loading && <p>Loading...</p>}
        {error && <p className="error">{error}</p>}

        {!loading && !complaints.length && <p>No complaints found in this tab.</p>}

        <div className="list">
          {complaints.map((complaint) => (
            <div key={complaint._id} className="item">
              <h3>{complaint.title}</h3>
              <p>{complaint.description}</p>
              <p>
                <strong>Student:</strong> {complaint.student?.name} ({complaint.student?.email})
              </p>
              <p>
                <strong>Department:</strong> {complaint.department || 'Not Provided'}
              </p>
              <p>
                <strong>Status:</strong> {complaint.status}
              </p>
              <p>
                <strong>Assigned To:</strong> {complaint.assignedTo || 'Not Assigned'}
              </p>

              {complaint.imageUrl && (
                <div className="form-group">
                  <p>
                    <strong>Issue Photo:</strong>
                  </p>
                  <img
                    src={`${SERVER_BASE_URL}${complaint.imageUrl}`}
                    alt="Complaint evidence"
                    className="complaint-image"
                  />
                </div>
              )}

              {complaint.feedback?.text && (
                <div className="form-group">
                  <p>
                    <strong>Student Feedback:</strong> {complaint.feedback.text}
                  </p>
                </div>
              )}

              <div className="row">
                {STATUS_OPTIONS.map((status) => (
                  <button key={status} onClick={() => updateStatus(complaint._id, status)}>
                    Mark {status}
                  </button>
                ))}

                <button onClick={() => assignComplaint(complaint._id)}>Assign</button>
                <button onClick={() => deleteComplaint(complaint._id)} style={{ background: '#b91c1c' }}>
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;
