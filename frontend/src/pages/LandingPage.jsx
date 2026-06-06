import React from 'react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import logoSrc from '../assets/logo.jpg';
import backgroundImage from ".././assets/bgImagae.jpg";
import { Link } from 'react-router-dom';

const LandingPage = () => {
  const studentFeatures = [
    { title: 'Discover Events', description: 'Find events tailored to your interests.' },
    { title: 'Register Easily', description: 'Quick and seamless event registration.' },
    { title: 'Join Clubs', description: 'Connect with student organizations.' },
    { title: 'Personalized Feed', description: 'Stay updated with relevant activities.' },
  ];

  const clubFeatures = [
    { title: 'Create & Manage Events', description: 'Effortlessly organize and promote your events.' },
    { title: 'Manage Registrations', description: 'Track attendees and simplify check-ins.' },
    { title: 'Announce to Members', description: 'Direct communication with your club members.' },
    { title: 'Boost Engagement', description: 'Increase participation and visibility.' },
  ];

  const steps = [
    { title: 'Discover & Create', description: 'Find or list events/clubs.' },
    { title: 'Participate & Manage', description: 'Join or organize activities.' },
    { title: 'Stay Informed', description: 'Receive timely notifications.' },
    { title: 'Connect & Thrive', description: 'Build connections and grow.' },
  ];

  return (
    <div className="flex flex-col min-h-screen font-sans antialiased bg-gray-50">

      {/* Navbar */}
      <Navbar />

      {/* Hero Section */}
      <section
        className="relative w-full h-[75vh] flex items-center justify-center text-center"
        style={{
          backgroundImage: `url(${backgroundImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-indigo-600/70 to-purple-600/50 z-10"></div>
        <div className="relative z-20 max-w-4xl mx-auto px-6 sm:px-12 text-white">
          <img src={logoSrc} alt="CampusConnect Logo" className="h-16 w-auto mx-auto mb-4 md:mb-6" />
          <p className="text-indigo-200 font-semibold mb-2 uppercase tracking-wide">Your Campus, Connected</p>
          <h1 className="text-3xl md:text-5xl font-extrabold mb-6 leading-tight">
            Connect, Collaborate & Conquer Campus Life
          </h1>
          <p className="text-base md:text-lg mb-8 max-w-2xl mx-auto text-indigo-100">
            Discover events, join clubs, and engage with fellow students seamlessly.
          </p>
          <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <a
              href="#signup"
              className="inline-flex items-center justify-center px-10 py-4 text-base font-medium rounded-lg shadow-lg text-white bg-indigo-600 hover:bg-indigo-700 transition duration-300 transform hover:scale-105"
            >
              Join CampusConnect
            </a>
            <a
              href="#features"
              className="inline-flex items-center justify-center px-10 py-4 text-base font-medium rounded-lg shadow-lg text-indigo-600 bg-white hover:bg-gray-100 transition duration-300 transform hover:scale-105"
            >
              Explore Events
            </a>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-indigo-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-extrabold text-indigo-900 text-center mb-12">Why CampusConnect?</h2>

          {/* Students */}
          <div className="mb-16">
            <h3 className="text-xl md:text-2xl font-semibold text-indigo-800 text-center mb-6">For Students</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {studentFeatures.map((f, idx) => (
                <div key={idx} className="bg-white p-6 rounded-xl shadow-lg flex flex-col items-center text-center hover:scale-105 transition duration-300">
                  <div className="h-12 w-12 bg-indigo-600 rounded-full mb-4 flex items-center justify-center text-white font-bold">{idx+1}</div>
                  <h4 className="text-lg font-medium text-indigo-900 mb-2">{f.title}</h4>
                  <p className="text-sm text-indigo-700">{f.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Clubs */}
          <div>
            <h3 className="text-xl md:text-2xl font-semibold text-indigo-800 text-center mb-6">For Clubs</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {clubFeatures.map((f, idx) => (
                <div key={idx} className="bg-white p-6 rounded-xl shadow-lg flex flex-col items-center text-center hover:scale-105 transition duration-300">
                  <div className="h-12 w-12 bg-indigo-600 rounded-full mb-4 flex items-center justify-center text-white font-bold">{idx+1}</div>
                  <h4 className="text-lg font-medium text-indigo-900 mb-2">{f.title}</h4>
                  <p className="text-sm text-indigo-700">{f.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-20 bg-indigo-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-extrabold text-indigo-900 text-center mb-12">How It Works</h2>
          <div className="flex flex-col md:flex-row justify-center items-center space-y-8 md:space-y-0 md:space-x-6">
            {steps.map((step, idx) => (
              <div key={idx} className="flex flex-col items-center text-center p-4 md:w-1/4 hover:scale-105 transition duration-300">
                <div className="bg-indigo-600 text-white rounded-full h-12 w-12 flex items-center justify-center mb-3 font-bold">{idx+1}</div>
                <h4 className="text-lg font-medium text-indigo-900 mb-1">{step.title}</h4>
                <p className="text-sm text-indigo-700">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-center">
        <div className="max-w-4xl mx-auto px-6 sm:px-8 lg:px-10">
          <h2 className="text-3xl md:text-4xl font-extrabold mb-4 animate-pulse">
            Join the CampusConnect Community Today!
          </h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto opacity-90">
            Sign up now and start experiencing a more connected and vibrant campus life.
          </p>
          <Link
            to="/signup"
            className="inline-flex items-center justify-center px-12 py-4 text-xl font-bold rounded-lg shadow-lg text-indigo-700 bg-white hover:bg-indigo-50 transition duration-300 transform hover:scale-110"
          >
            Sign Up Now
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default LandingPage;
