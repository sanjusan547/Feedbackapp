import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import './signin.css'
function Signin() {
  const [form, setForm] = useState({ username: '', password: '' });
  const navigate = useNavigate();

  const handleChange = e => setForm({...form, [e.target.name]: e.target.value});

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      const res = await axios.post('/api/signin/', form);
      console.log('Login response:', res.data);
      const { access,refresh} = res.data.tokens;
      console.log("accesstoken",access)
      localStorage.setItem('access_token', access);
      localStorage.setItem('refresh_token', refresh);
      alert('Login successful!');
      navigate('/feedback');
    } catch (err) {
      alert('Login failed. Check credentials.');
    }
  };

   return (
    <div className="signin-container w-sm-50 w-100">
      <form onSubmit={handleSubmit} className="signin-form p-4 shadow rounded bg-white">
        <h2 className="mb-4 text-center" style={{fontFamily:'Anton'}}>Sign In</h2>
        <div className="mb-3">
          <input
            name="username"
            placeholder="Username"
            onChange={handleChange}
            required
            className="form-control"
          />
        </div>
        <div className="mb-3">
          <input
            name="password"
            type="password"
            placeholder="Password"
            onChange={handleChange}
            required
            className="form-control"
          />
        </div>
        <button type="submit" className="btn btn-primary w-100">
          Login
        </button>
      </form>

      <p className="mt-3 text-center">
        New user? <Link to="/signup">Sign up here</Link>
      </p>
      <p className="text-center">
        Admin? <Link to="/admin-login">Admin Login</Link>
      </p>
    </div>
  );
}
export default Signin;
