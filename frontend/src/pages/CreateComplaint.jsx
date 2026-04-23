import { useState } from 'react';
import api from '../api/axios';

const CreateComplaint = () => {
  const [form, setForm] = useState({
    title: '',
    description: '',
    category: 'general',
    department: ''
  });
  const [image, setImage] = useState(null);
  const [previewUrl, setPreviewUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];

    if (!file) {
      return;
    }

    setImage(file);
    setPreviewUrl(URL.createObjectURL(file));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      const formData = new FormData();
      formData.append('title', form.title);
      formData.append('description', form.description);
      formData.append('category', form.category);
      formData.append('department', form.department);

      if (image) {
        formData.append('image', image);
      }

      await api.post('/complaints', formData);
      setSuccess('Complaint submitted successfully.');
      setForm({ title: '', description: '', category: 'general', department: '' });
      setImage(null);
      setPreviewUrl('');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit complaint');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <div className="card">
        <h2>Create Complaint</h2>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Title</label>
            <input name="title" value={form.title} onChange={handleChange} required />
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea name="description" rows="4" value={form.description} onChange={handleChange} required />
          </div>

          <div className="form-group">
            <label>Category</label>
            <input name="category" value={form.category} onChange={handleChange} />
          </div>

          <div className="form-group">
            <label>Department</label>
            <select name="department" value={form.department} onChange={handleChange} required>
              <option value="">Select Department</option>
              <option value="Electrical">Electrical</option>
              <option value="Civil">Civil</option>
              <option value="Mechanical">Mechanical</option>
              <option value="Computer Science">Computer Science</option>
              <option value="Electronics">Electronics</option>
              <option value="Administration">Administration</option>
              <option value="Hostel">Hostel</option>
            </select>
          </div>

          <div className="form-group">
            <label>Issue Photo (Upload from files or open camera)</label>
            <input type="file" accept="image/*" onChange={handleImageChange} />
          </div>

          {previewUrl && (
            <div className="form-group">
              <img src={previewUrl} alt="Issue preview" className="complaint-image" />
            </div>
          )}

          <button disabled={loading} type="submit">
            {loading ? 'Submitting...' : 'Submit Complaint'}
          </button>

          {error && <p className="error">{error}</p>}
          {success && <p className="success">{success}</p>}
        </form>
      </div>
    </div>
  );
};

export default CreateComplaint;
