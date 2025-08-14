import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import './signin.css'

function Signup() {
  const [form, setForm] = useState({ username: '', email: '', password: '' });
  const navigate = useNavigate();

  const handleChange = e => {
    setForm({...form, [e.target.name]: e.target.value});
  };

const handleSubmit = async e => {
    e.preventDefault();
    try {
      await axios.post('http://127.0.0.1:8000/api/signup/', form);
      alert('Signup successful! Please login.');
      navigate('/');
    } catch (err) {
      console.error('Signup error:', err.response || err.message || err);
      alert('Signup failed. Try again.');
    }
  }; 
return (
  <div className="signin-container w-sm-50 w-100">
    <form className="signin-form p-4 shadow rounded bg-white" onSubmit={handleSubmit}>
      <h2 className="mb-4 text-center b-5" style={{fontFamily:"Anton"}}>Sign Up</h2>
      <div className="mb-3">
      <input className="form-control" name="username" placeholder="Username" onChange={handleChange} required />
      </div>
       <div className="mb-3">
      <input className="form-control" name="email" type="email" placeholder="Email" onChange={handleChange} required />
      </div>
       <div className="mb-3">
      <input className="form-control" name="password" type="password" placeholder="Password" onChange={handleChange} required />
      </div>
      <button className="btn btn-primary w-100" type="submit">Register</button>
    </form>
    </div>
  );
}

export default Signup;
