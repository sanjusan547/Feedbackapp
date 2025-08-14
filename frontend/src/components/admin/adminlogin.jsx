import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function AdminLogin() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async e => {
    e.preventDefault();

    try {
      console.log('Submitting login with', username, password);

      const res = await axios.post('/api/signin/', { username, password });
      const { user, tokens } = res.data;
      console.log("data", res.data);
      localStorage.setItem('access_token', tokens.access);
      localStorage.setItem('refresh_token', tokens.refresh);

      if (user.username === 'admin' && password === 'admin123') {
        localStorage.setItem('admin', 'true'); 
        console.log('Admin logged in, navigating to admin dashboard');
        navigate('/admin-dashboard',{ replace: true });
      } else {
         console.log('User logged in, navigating to feedback');
        alert('You are not admin or invalid admin credentials');
      }
    } catch (err) {
      alert('Login failed. Check credentials.');
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="p-4 shadow rounded bg-white"
      style={{ maxWidth: '400px', margin: '40px auto' ,marginTop:'200px'}}
    >
      <h2 className="mb-4 text-center">Admin Login</h2>

      <div className="mb-3">
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={e => setUsername(e.target.value)}
          required
          className="form-control"
        />
      </div>

      <div className="mb-3">
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          required
          className="form-control"
        />
      </div>

      <button type="submit" className="btn btn-primary w-100">
        Login
      </button>
    </form>
  );
}


export default AdminLogin;
