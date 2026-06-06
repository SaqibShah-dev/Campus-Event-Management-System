import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import Login from './components/auth/Login';
import SignUp from './components/auth/SignUp';
import StudentDashboard from './pages/StudentDashboard';
import ClubDashboard from './pages/ClubDashboard';
import AdminDashboard from './pages/AdminDashboard';

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<LandingPage />} />
        <Route path='/signup' element={<SignUp />} />
        <Route path='/login' element={<Login />} />
        <Route path = "/student-dashboard" element = {<StudentDashboard/>}/>
        <Route path='/admin-dashboard' element = {<AdminDashboard/>}/>
        <Route path= "/club-dashboard" element = {<ClubDashboard/>}/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
