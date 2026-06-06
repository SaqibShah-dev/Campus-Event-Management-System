import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import apiClient from '../../api/Api';
import Alert from '../Alert';

const SignUp = () => {
  const navigate = useNavigate();
  const [role, setRole] = useState('student'); 
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
    clubName: '',
    adminCode: '',
    agreeToTerms: false,
  });
  const [errors, setErrors] = useState({});
  const [alertConfig, setAlertConfig] = useState(null);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
    setAlertConfig(null);
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.firstName.trim()) newErrors.firstName = 'First name is required';
    if (!formData.lastName.trim()) newErrors.lastName = 'Last name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email is invalid';
    if (!formData.password) newErrors.password = 'Password is required';
    else if (formData.password.length < 8) newErrors.password = 'Password must be at least 8 characters';
    if (!formData.confirmPassword) newErrors.confirmPassword = 'Please confirm your password';
    else if (formData.password !== formData.confirmPassword) newErrors.confirmPassword = 'Passwords do not match';
    if (!formData.agreeToTerms) newErrors.agreeToTerms = 'You must agree to the terms';

    if (role === 'club' && !formData.clubName.trim()) newErrors.clubName = 'Club name is required';
    if (role === 'admin' && !formData.adminCode.trim()) newErrors.adminCode = 'Admin code is required';

    return newErrors;
  };

  const handleAlertClose = () => {
    setAlertConfig(null);
  };

  const handleSubmit = async (e) => {
  e.preventDefault();
  const newErrors = validateForm();
  if (Object.keys(newErrors).length > 0) return setErrors(newErrors);

  try {
    const payload = {
      name: `${formData.firstName} ${formData.lastName}`,
      email: formData.email,
      password: formData.password,
      role: role
    };

    if (role === 'club') payload.clubName = formData.clubName;
    if (role === 'admin') payload.adminCode = formData.adminCode;

    const res = await apiClient.post('/api/auth/signup', payload);

    localStorage.setItem('token', res.data.token);
    localStorage.setItem('user', JSON.stringify(res.data.user));

    setAlertConfig({
      type: 'success',
      message: `Account created successfully as ${role}! Redirecting...`
    });

    // Redirect based on role
    setTimeout(() => {
      if (role === 'student') {
        navigate('/student-dashboard'); // <-- your student dashboard route
      } else if (role === 'club') {
        navigate('/club-dashboard');
      } else if (role === 'admin') {
        navigate('/admin-dashboard');
      }
    }, 2500);

  } catch (err) {
    setAlertConfig({
      type: 'error',
      message: err.response?.data?.msg || 'Signup failed. Please try again.'
    });
  }
};

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="w-full max-w-lg bg-white rounded-2xl shadow-xl p-10">
        {/* ... (all the form JSX remains the same until the apiError part) ... */}
        <h1 className="text-3xl font-extrabold text-gray-800 text-center mb-3">Create Your Account</h1>
        <p className="text-gray-500 text-center mb-6">Join CampusConnect and connect with your campus community</p>

        {/* Role selection */}
        <div className="flex justify-center mb-6 gap-3">
          {['student', 'club', 'admin'].map(r => (
            <button
              key={r}
              type="button"
              onClick={() => setRole(r)}
              className={`px-4 py-2 rounded-xl font-semibold transition-all ${role === r ? 'bg-indigo-600 text-white shadow-md' : 'bg-gray-200 text-gray-700 hover:bg-indigo-50'}`}
            >
              {r.charAt(0).toUpperCase() + r.slice(1)}
            </button>
          ))}
        </div>

        <form className="space-y-4" onSubmit={handleSubmit}>
          {/* First Name & Last Name */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <input type="text" name="firstName" placeholder="First Name" value={formData.firstName} onChange={handleChange}
                className={`w-full px-4 py-3 border rounded-xl text-base focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-colors ${errors.firstName ? 'border-red-500' : 'border-gray-300'}`} />
              {errors.firstName && <p className="text-red-500 text-xs mt-1">{errors.firstName}</p>}
            </div>
            <div>
              <input type="text" name="lastName" placeholder="Last Name" value={formData.lastName} onChange={handleChange}
                className={`w-full px-4 py-3 border rounded-xl text-base focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-colors ${errors.lastName ? 'border-red-500' : 'border-gray-300'}`} />
              {errors.lastName && <p className="text-red-500 text-xs mt-1">{errors.lastName}</p>}
            </div>
          </div>

          {/* Email & Password */}
          <input type="email" name="email" placeholder="Email" value={formData.email} onChange={handleChange}
            className={`w-full px-4 py-3 border rounded-xl text-base focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-colors ${errors.email ? 'border-red-500' : 'border-gray-300'}`} />
          {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}

          <input type="password" name="password" placeholder="Password" value={formData.password} onChange={handleChange}
            className={`w-full px-4 py-3 border rounded-xl text-base focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-colors ${errors.password ? 'border-red-500' : 'border-gray-300'}`} />
          {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password}</p>}

          <input type="password" name="confirmPassword" placeholder="Confirm Password" value={formData.confirmPassword} onChange={handleChange}
            className={`w-full px-4 py-3 border rounded-xl text-base focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-colors ${errors.confirmPassword ? 'border-red-500' : 'border-gray-300'}`} />
          {errors.confirmPassword && <p className="text-red-500 text-xs mt-1">{errors.confirmPassword}</p>}

          {/* Role-specific */}
          {role === 'club' && <input type="text" name="clubName" placeholder="Club Name" value={formData.clubName} onChange={handleChange}
            className={`w-full px-4 py-3 border rounded-xl text-base focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-colors ${errors.clubName ? 'border-red-500' : 'border-gray-300'}`} />}
          {errors.clubName && <p className="text-red-500 text-xs mt-1">{errors.clubName}</p>}

          {role === 'admin' && <input type="text" name="adminCode" placeholder="Admin Code" value={formData.adminCode} onChange={handleChange}
            className={`w-full px-4 py-3 border rounded-xl text-base focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-colors ${errors.adminCode ? 'border-red-500' : 'border-gray-300'}`} />}
          {errors.adminCode && <p className="text-red-500 text-xs mt-1">{errors.adminCode}</p>}

          {/* Terms */}
          <div className="flex items-start">
            <input type="checkbox" name="agreeToTerms" id="terms" checked={formData.agreeToTerms} onChange={handleChange}
              className="mt-1 w-4 h-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500" />
            <label htmlFor="terms" className="ml-2 text-sm text-gray-600">
              I agree to the{' '}
              <a href="#" className="text-indigo-600 hover:underline">Terms & Conditions</a> and{' '}
              <a href="#" className="text-indigo-600 hover:underline">Privacy Policy</a>
            </label>
          </div>
          {errors.agreeToTerms && <p className="text-red-500 text-xs mt-1">{errors.agreeToTerms}</p>}

          <button type="submit" className="w-full bg-indigo-600 text-white rounded-xl py-3.5 text-lg font-semibold hover:bg-indigo-700 transition-colors">
            Create Account
          </button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-gray-600">Already have an account? <Link to="/login" className="text-indigo-600 font-medium hover:underline">Login</Link></p>
        </div>
      </div>

      {alertConfig && (
        <Alert
          key={Date.now()} // Using a key ensures a new alert is rendered if the type changes quickly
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

export default SignUp;