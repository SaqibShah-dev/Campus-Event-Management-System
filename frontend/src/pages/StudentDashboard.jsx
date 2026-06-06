// src/pages/StudentDashboard.jsx
import React, { useState, useEffect } from 'react';
import { XMarkIcon } from '@heroicons/react/24/outline';

// Import the new layout components
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import EventCard from '../pages/EventCard';
import EventModal from '../pages/EventModal';
import Alert from '../components/Alert';

const StudentDashboard = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [events, setEvents] = useState([]);
  const [filteredEvents, setFilteredEvents] = useState([]);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({ category: 'all', date: 'all', location: 'all' });
  const [alertConfig, setAlertConfig] = useState(null);
  const [registeredEvents, setRegisteredEvents] = useState([]);

  // Mock event data
  useEffect(() => {
    const mockEvents = [
      { id: 1, title: "Tech Innovation Summit", club: "Tech Club", category: "Technology", description: "Join us for an exciting summit featuring the latest innovations in technology, AI, and software development. Network with industry professionals and discover emerging trends.", date: "2023-11-15", time: "10:00 AM", venue: "Main Auditorium", location: "Building A", banner: "https://picsum.photos/seed/tech123/600/400.jpg", registered: false },
      { id: 2, title: "Annual Art Exhibition", club: "Art Society", category: "Arts", description: "Explore the creative works of our talented students in this annual exhibition. Paintings, sculptures, and digital art will be on display.", date: "2023-11-20", time: "2:00 PM", venue: "Art Gallery", location: "Building B", banner: "https://picsum.photos/seed/art456/600/400.jpg", registered: false },
      { id: 3, title: "Career Fair 2023", club: "Career Services", category: "Career", description: "Connect with top employers and explore internship and job opportunities. Bring your resume and dress professionally.", date: "2023-11-25", time: "9:00 AM", venue: "Sports Complex", location: "Building C", banner: "https://picsum.photos/seed/career789/600/400.jpg", registered: false },
      { id: 4, title: "International Food Festival", club: "Cultural Exchange", category: "Cultural", description: "Taste cuisines from around the world prepared by our international students. Enjoy performances and cultural displays.", date: "2023-12-01", time: "5:00 PM", venue: "Campus Green", location: "Outdoor", banner: "https://picsum.photos/seed/food321/600/400.jpg", registered: false },
      { id: 5, title: "Coding Bootcamp", club: "Computer Science Dept", category: "Technology", description: "Intensive weekend bootcamp covering web development fundamentals. No prior experience required.", date: "2023-12-05", time: "10:00 AM", venue: "Computer Lab 2", location: "Building D", banner: "https://picsum.photos/seed/code654/600/400.jpg", registered: false },
      { id: 6, title: "Music Concert", club: "Music Club", category: "Arts", description: "Enjoy an evening of classical and contemporary music performed by our talented student musicians.", date: "2023-12-10", time: "7:00 PM", venue: "Concert Hall", location: "Building E", banner: "https://picsum.photos/seed/music987/600/400.jpg", registered: false },
      { id: 7, title: "Sustainability Workshop", club: "Environmental Club", category: "Environment", description: "Learn practical ways to reduce your carbon footprint and contribute to a more sustainable campus.", date: "2023-12-15", time: "3:00 PM", venue: "Lecture Hall 3", location: "Building A", banner: "https://picsum.photos/seed/sustain246/600/400.jpg", registered: false },
      { id: 8, title: "Basketball Tournament", club: "Sports Association", category: "Sports", description: "Annual inter-department basketball tournament. Come support your team or register to participate.", date: "2023-12-20", time: "1:00 PM", venue: "Basketball Court", location: "Sports Complex", banner: "https://picsum.photos/seed/sports135/600/400.jpg", registered: false }
    ];
    setEvents(mockEvents);
    setFilteredEvents(mockEvents);
  }, []);

  // Apply filters and search
  useEffect(() => {
    let result = events;
    if (searchTerm) {
      result = result.filter(event => event.title.toLowerCase().includes(searchTerm.toLowerCase()) || event.club.toLowerCase().includes(searchTerm.toLowerCase()) || event.description.toLowerCase().includes(searchTerm.toLowerCase()));
    }
    if (filters.category !== 'all') result = result.filter(event => event.category === filters.category);
    if (filters.date !== 'all') { /* ... date filtering logic ... */ }
    if (filters.location !== 'all') result = result.filter(event => event.location === filters.location);
    setFilteredEvents(result);
  }, [events, searchTerm, filters]);

  // Toggle dark mode
  useEffect(() => {
    if (darkMode) { document.documentElement.classList.add('dark'); } 
    else { document.documentElement.classList.remove('dark'); }
  }, [darkMode]);

  // Handle event registration
  const handleRegister = (eventId) => {
    setEvents(prevEvents => prevEvents.map(event => event.id === eventId ? { ...event, registered: true } : event));
    setRegisteredEvents(prev => [...prev, eventId]);
    showAlert('success', "You have been successfully registered for the event!");
  };

  // Show alert notification
  const showAlert = (type, message) => {
    setAlertConfig({ type, message });
  };

  const handleAlertClose = () => setAlertConfig(null);

  // Modal controls
  const openEventModal = (event) => { setSelectedEvent(event); setShowModal(true); };
  const closeModal = () => { setShowModal(false); setSelectedEvent(null); };
  const clearFilters = () => { setFilters({ category: 'all', date: 'all', location: 'all' }); setSearchTerm(''); };
  
  const categories = [...new Set(events.map(event => event.category))];
  const locations = [...new Set(events.map(event => event.location))];

  return (
    <div className={`min-h-screen ${darkMode ? 'dark' : ''} flex flex-col`}>
      {/* Main Content Area */}
      <div className="flex-grow bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
        {/* Use the Navbar component and pass state/props */}
        <Navbar
          darkMode={darkMode}
          setDarkMode={setDarkMode}
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
        />

        {/* Filter Bar */}
        <div className="bg-white dark:bg-gray-800 shadow-sm transition-colors duration-300">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex flex-wrap gap-4 items-center">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Category</label>
                <select className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500" value={filters.category} onChange={(e) => setFilters({...filters, category: e.target.value})}>
                  <option value="all">All Categories</option>
                  {categories.map(category => <option key={category} value={category}>{category}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Date</label>
                <select className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500" value={filters.date} onChange={(e) => setFilters({...filters, date: e.target.value})}>
                  <option value="all">All Dates</option>
                  <option value="week">This Week</option>
                  <option value="month">This Month</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Location</label>
                <select className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500" value={filters.location} onChange={(e) => setFilters({...filters, location: e.target.value})}>
                  <option value="all">All Locations</option>
                  {locations.map(location => <option key={location} value={location}>{location}</option>)}
                </select>
              </div>
              <button onClick={clearFilters} className="mt-6 px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-md hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors duration-200 flex items-center">
                <XMarkIcon className="h-5 w-5 mr-1" /> Clear Filters
              </button>
            </div>
          </div>
        </div>

        {/* Event Grid */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {filteredEvents.length === 0 ? (
            <div className="text-center py-12"><p className="text-gray-500 dark:text-gray-400 text-lg">No events found matching your criteria.</p></div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredEvents.map(event => (
                <EventCard key={event.id} event={event} onViewDetails={openEventModal} onRegister={handleRegister} isRegistered={registeredEvents.includes(event.id)} />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Use the Footer component */}
      <Footer />

      {/* Event Modal */}
      {showModal && selectedEvent && (
        <EventModal event={selectedEvent} onClose={closeModal} onRegister={handleRegister} isRegistered={registeredEvents.includes(selectedEvent.id)} />
      )}

      {/* Alert Component */}
      {alertConfig && (
        <Alert key={Date.now()} type={alertConfig.type} message={alertConfig.message} onClose={handleAlertClose} autoClose={true} timeout={4000} />
      )}
    </div>
  );
};

export default StudentDashboard;