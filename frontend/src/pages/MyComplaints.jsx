import { useEffect, useState } from 'react';
import api from '../api/axios';

const SERVER_BASE_URL = 'http://localhost:5000';

const MyComplaints = () => {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [feedbackInputs, setFeedbackInputs] = useState({});
  const [submittingFeedbackId, setSubmittingFeedbackId] = useState('');

  const isResolved = (status) => (status || '').toLowerCase() === 'resolved';

  const fetchMyComplaints = async () => {
    try {
      setLoading(true);
      const response = await api.get('/complaints/my');
      setComplaints(response.data?.complaints || []);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load complaints');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMyComplaints();
  }, []);

  const handleFeedbackChange = (complaintId, value) => {
    setFeedbackInputs((prev) => ({ ...prev, [complaintId]: value }));
  };

  const submitFeedback = async (complaintId) => {
    const text = (feedbackInputs[complaintId] || '').trim();

    if (!text) {
      alert('Please enter feedback before submitting.');
      return;
    }

    try {
      setSubmittingFeedbackId(complaintId);
      await api.put(`/complaints/${complaintId}/feedback`, { text });
      setFeedbackInputs((prev) => ({ ...prev, [complaintId]: '' }));
      fetchMyComplaints();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to submit feedback');
    } finally {
      setSubmittingFeedbackId('');
    }
  };

  return (
    <div className="container">
      <div className="card">
        <h2>My Complaints</h2>

        {loading && <p>Loading...</p>}
        {error && <p className="error">{error}</p>}

        {!loading && !complaints.length && <p>No complaints found.</p>}

        <div className="list">
          {complaints.map((complaint) => (
            <div key={complaint._id} className="item">
              <h3>{complaint.title}</h3>
              <p>{complaint.description}</p>
              <p>
                <strong>Status:</strong> {complaint.status}
              </p>
              <p>
                <strong>Assigned To:</strong> {complaint.assignedTo || 'Not Assigned'}
              </p>
              <p>
                <strong>Department:</strong> {complaint.department || 'Not Provided'}
              </p>
              <p>
                <strong>Category:</strong> {complaint.category}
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

              {isResolved(complaint.status) && (
                <div className="form-group">
                  {complaint.feedback?.text ? (
                    <p>
                      <strong>Your Feedback:</strong> {complaint.feedback.text}
                    </p>
                  ) : (
                    <>
                      <label>Give Feedback for this Resolved Complaint</label>
                      <textarea
                        rows="3"
                        value={feedbackInputs[complaint._id] || ''}
                        onChange={(e) => handleFeedbackChange(complaint._id, e.target.value)}
                        placeholder="Write your feedback here..."
                      />
                      <button
                        type="button"
                        onClick={() => submitFeedback(complaint._id)}
                        disabled={submittingFeedbackId === complaint._id}
                        style={{ marginTop: '8px' }}
                      >
                        {submittingFeedbackId === complaint._id ? 'Submitting...' : 'Submit Feedback'}
                      </button>
                    </>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MyComplaints;
