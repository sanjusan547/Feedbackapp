
import React from 'react';
import { BrowserRouter,Routes, Route } from 'react-router-dom';
import Signup from './components/logins/signup';
import Signin from './components/logins/signin';
import FeedbackForm from './components/feedback/feedback';
import AdminLogin from './components/admin/adminlogin';
import AdminDashboard from './components/admin/admindashboard';
import 'bootstrap/dist/css/bootstrap.min.css';


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Signin/>} />
        <Route path="/signup" element={<Signup/>} />
        <Route path="/feedback" element={<FeedbackForm />} />
        <Route path="/admin-login" element={<AdminLogin />} />
        <Route path="/admin-dashboard" element={<AdminDashboard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
