import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Api from '../../api/Api';
import Alert from '../Alert';

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [alertConfig, setAlertConfig] = useState(null);

  const handleLogin = async (e) => {
    e.preventDefault();
    setAlertConfig(null);

    try {
      const res = await Api.post('/api/auth/login', { email, password });
      console.log('Login response:', res.data);

      // Save token and user in localStorage
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('user', JSON.stringify(res.data.user));

      setAlertConfig({
        type: 'success',
        message: 'Login successful! Redirecting to your dashboard...'
      });

      const role = res.data.user?.role || 'student';
      const redirectMap = {
        student: '/student-dashboard',
        club: '/club-dashboard',
        admin: '/admin-dashboard'
      };

      setTimeout(() => {
        navigate(redirectMap[role] || '/');
      }, 1500);

    } catch (err) {
      setAlertConfig({
        type: 'error',
        message: err.response?.data?.msg || 'Login failed. Please check your credentials and try again.'
      });
    }
  };

  const handleAlertClose = () => {
    setAlertConfig(null);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="bg-white rounded-2xl shadow-2xl p-10 w-full max-w-md">
        <h1 className="text-3xl font-extrabold text-gray-800 mb-2 text-center">
          Welcome Back
        </h1>
        <p className="text-gray-500 text-center mb-8">Log in to your CampusConnect account</p>

        <form className="space-y-5" onSubmit={handleLogin}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setAlertConfig(null);
            }}
            required
            className="w-full px-4 py-3.5 border border-gray-300 rounded-xl text-base focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-colors"
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              setAlertConfig(null);
            }}
            required
            className="w-full px-4 py-3.5 border border-gray-300 rounded-xl text-base focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-colors"
          />
          <button
            type="submit"
            className="w-full bg-indigo-600 text-white rounded-xl py-3.5 text-lg font-semibold hover:bg-indigo-700 transition-colors"
          >
            Login
          </button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-gray-600 mb-2">
            Don't have an account?{' '}
            <Link to="/signup" className="text-indigo-600 font-medium hover:underline">
              Sign Up
            </Link>
          </p>
        </div>
      </div>

      {alertConfig && (
        <Alert
          key={Date.now()} // Key ensures re-render if alert type changes quickly
          type={alertConfig.type}
          message={alertConfig.message}
          onClose={handleAlertClose}
          autoClose={true}
          timeout={4000}
        />
      )}
    </div>
  );
};

export default Login;