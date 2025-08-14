import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function AdminDashboard() {
  const [feedbacks, setFeedbacks] = useState([]);
  const navigate = useNavigate();
  

  useEffect(() => {
    if (!localStorage.getItem('admin')) {
      navigate('/admin-login');
      return;
    }

    async function fetchFeedback() {
      const token = localStorage.getItem('access_token');
      try {
        const res = await axios.get('/api/admin/feedbacks/',{headers: { Authorization: `Bearer ${token}` }});
        setFeedbacks(res.data);
        console.log("feedbacks",res.data)
      } catch (err) {
        alert('Failed to load feedback summary.');
      }
    }
    fetchFeedback();
  }, [navigate]);

  return (
    <div className="container mt-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Admin Dashboard</h2>
        <button
          className="btn btn-danger"
          onClick={() => {
            localStorage.removeItem('admin');
            navigate('/admin-login');
          }}
        >
          Logout
        </button>
      </div>

      <div className="table-responsive shadow rounded">
        <table className="table table-bordered table-hover mb-0">
          <thead className="table-dark">
            <tr>
              <th>User</th>
              <th>Rating</th>
              <th>Comment</th>
              <th>Sentiment</th>
              <th>Submitted At</th>
            </tr>
          </thead>
          <tbody>
            {feedbacks.length === 0 ? (
              <tr>
                <td colSpan="5" className="text-center py-4">
                  No feedbacks yet.
                </td>
              </tr>
            ) : (
              feedbacks.map(fb => (
                <tr key={fb.id}>
                  <td>{fb.user.username}</td>
                  <td>{fb.rating}</td>
                  <td>{fb.comment}</td>
                  <td>{fb.sentiment}</td>
                  <td>{new Date(fb.created_at).toLocaleString()}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default AdminDashboard;
