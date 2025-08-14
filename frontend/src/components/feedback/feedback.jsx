import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function FeedbackForm() {
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');

  const navigate = useNavigate();
  
  const handleSubmit = async e => {
    e.preventDefault();
    const token = localStorage.getItem('access_token');
    if (!token) {
      alert('Please login first.');
      return;
    }
    try {
      await axios.post('/api/feedback/', { rating, comment }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      alert('Feedback submitted. Thank you!');
      setRating(5);
      setComment('');
    } catch (err) {
      console.error('Feedback submit error:', err.response || err.message || err);
      console.error('Error data:', err.response?.data);
      alert('Failed to submit feedback.');
    }
  };

  return (
    <>
      <form onSubmit={handleSubmit} className="p-4 shadow rounded bg-white" style={{ maxWidth: '500px',margin:'auto',marginTop:'100px'}}>
        <h2 className="mb-4 text-center" style={{fontWeight:'bold'}}>Submit Feedback</h2>

        <div className="mb-3">
          <label className="form-label">Rating (1 to 5):</label>
          <input
            type="number"
            min="1"
            max="5"
            value={rating}
            onChange={e => setRating(e.target.value)}
            required
            className="form-control"
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Comments:</label>
          <textarea
            value={comment}
            onChange={e => setComment(e.target.value)}
            required
            className="form-control"
            rows={4}
          />
        </div>

        <button type="submit" className="btn btn-primary w-100">
          Send Feedback
        </button>
      </form>

      <div className="text-center mt-4">
        <button
          className="btn btn-outline-danger" style={{marginTop:'20px'}}
          onClick={() => {
            localStorage.removeItem('access_token');
            localStorage.removeItem('refresh_token');
            navigate('/'); // or your login route
          }}
        >
          Logout
        </button>
      </div>
    </>
  );
}

export default FeedbackForm;
