// ClubDashboard.jsx
import React, { useState, useEffect } from 'react';
// import { adminApi, publicApi } from '../admin/Admin'; // Assuming API integration

// SVG Icons (unchanged)
const HomeIcon = () => (
  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
  </svg>
);

const CalendarIcon = () => (
  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
  </svg>
);

const UsersIcon = () => (
  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
  </svg>
);

const PlusIcon = () => (
  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
  </svg>
);

const EditIcon = () => (
  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
  </svg>
);

const TrashIcon = () => (
  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
  </svg>
);

const SearchIcon = () => (
  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
  </svg>
);

const BellIcon = () => (
  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
  </svg>
);

const ChartIcon = () => (
  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
  </svg>
);

const CloseIcon = () => (
  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
  </svg>
);

const ClubDashboard = () => {
  const [currentView, setCurrentView] = useState('dashboard');
  const [events, setEvents] = useState([]);
  const [showEventForm, setShowEventForm] = useState(false);
  const [editingEvent, setEditingEvent] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [darkMode, setDarkMode] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [formErrors, setFormErrors] = useState({});
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState('');
  const [notifications, setNotifications] = useState([]);
  const [showNotifications, setShowNotifications] = useState(false);

  const [eventForm, setEventForm] = useState({
    title: '',
    description: '',
    date: '',
    time: '',
    location: '',
    category: 'Technology'
  });

  useEffect(() => {
    // Check for saved dark mode preference
    const savedDarkMode = localStorage.getItem('darkMode') === 'true';
    setDarkMode(savedDarkMode);
    
    // Fetch events from API
    fetchEvents();
    
    // Fetch notifications
    fetchNotifications();
  }, []);

  const fetchEvents = async () => {
    try {
      setLoading(true);
      // In a real app, this would be an API call
      // const response = await adminApi.getEvents();
      // setEvents(response.data);
      
      // Mock data for now
      setTimeout(() => {
        const mockEvents = [
          {
            id: 1,
            title: 'Tech Summit 2024',
            description: 'Annual technology conference featuring industry leaders and innovative workshops.',
            date: '2024-03-15',
            time: '10:00',
            location: 'Main Auditorium',
            category: 'Technology',
            registrations: 145,
            status: 'upcoming',
            image: 'https://picsum.photos/seed/tech2024/600/400.jpg'
          },
          {
            id: 2,
            title: 'AI Workshop',
            description: 'Hands-on AI workshop covering machine learning fundamentals and practical applications.',
            date: '2024-02-28',
            time: '14:00',
            location: 'Computer Lab',
            category: 'Technology',
            registrations: 89,
            status: 'ongoing',
            image: 'https://picsum.photos/seed/aiworkshop/600/400.jpg'
          },
          {
            id: 3,
            title: 'Career Fair',
            description: 'Connect with top employers and explore career opportunities in various industries.',
            date: '2024-01-20',
            time: '09:00',
            location: 'Exhibition Hall',
            category: 'Career',
            registrations: 234,
            status: 'completed',
            image: 'https://picsum.photos/seed/careerfair/600/400.jpg'
          },
          {
            id: 4,
            title: 'Design Thinking Seminar',
            description: 'Learn the principles of design thinking and how to apply them to solve complex problems.',
            date: '2024-04-10',
            time: '13:00',
            location: 'Conference Room B',
            category: 'Design',
            registrations: 67,
            status: 'upcoming',
            image: 'https://picsum.photos/seed/designthinking/600/400.jpg'
          }
        ];
        setEvents(mockEvents);
        setLoading(false);
      }, 1000);
    } catch (err) {
      setError('Failed to fetch events');
      setLoading(false);
    }
  };

  const fetchNotifications = async () => {
    try {
      // In a real app, this would be an API call
      // const response = await adminApi.getNotifications();
      // setNotifications(response.data);
      
      // Mock notifications
      const mockNotifications = [
        { id: 1, message: 'New user registration spike detected', read: false, time: '2 hours ago' },
        { id: 2, message: 'Event "Tech Summit 2024" is approaching', read: false, time: '5 hours ago' },
        { id: 3, message: 'Server maintenance scheduled for tonight', read: true, time: '1 day ago' }
      ];
      setNotifications(mockNotifications);
    } catch (err) {
      console.error('Failed to fetch notifications', err);
    }
  };

  useEffect(() => {
    // Save dark mode preference to localStorage
    localStorage.setItem('darkMode', darkMode);
  }, [darkMode]);

  const totalEvents = events.length;
  const totalRegistrations = events.reduce((sum, event) => sum + event.registrations, 0);
  const upcomingEvents = events.filter(e => e.status === 'upcoming').length;
  const unreadNotifications = notifications.filter(n => !n.read).length;

  const validateForm = () => {
    const errors = {};
    
    if (!eventForm.title.trim()) {
      errors.title = 'Event title is required';
    }
    
    if (!eventForm.description.trim()) {
      errors.description = 'Description is required';
    } else if (eventForm.description.length < 10) {
      errors.description = 'Description must be at least 10 characters';
    }
    
    if (!eventForm.date) {
      errors.date = 'Date is required';
    } else if (new Date(eventForm.date) < new Date().setHours(0,0,0,0)) {
      errors.date = 'Date cannot be in the past';
    }
    
    if (!eventForm.time) {
      errors.time = 'Time is required';
    }
    
    if (!eventForm.location.trim()) {
      errors.location = 'Location is required';
    }
    
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSaveEvent = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    try {
      setLoading(true);
      
      // In a real app, this would be an API call
      // if (editingEvent) {
      //   await adminApi.updateEvent(editingEvent.id, eventForm);
      // } else {
      //   await adminApi.createEvent(eventForm);
      // }
      
      // Mock API call
      setTimeout(() => {
        if (editingEvent) {
          setEvents(events.map(event => 
            event.id === editingEvent.id ? { 
              ...eventForm, 
              id: editingEvent.id,
              image: imagePreview || event.image,
              registrations: event.registrations,
              status: event.status
            } : event
          ));
        } else {
          const newEvent = {
            ...eventForm,
            id: events.length + 1,
            registrations: 0,
            status: 'upcoming',
            image: imagePreview || `https://picsum.photos/seed/event${events.length + 1}/600/400.jpg`
          };
          setEvents([...events, newEvent]);
        }
        
        setEventForm({
          title: '',
          description: '',
          date: '',
          time: '',
          location: '',
          category: 'Technology'
        });
        setEditingEvent(null);
        setImageFile(null);
        setImagePreview('');
        setShowEventForm(false);
        setLoading(false);
      }, 1000);
    } catch (err) {
      setError('Failed to save event');
      setLoading(false);
    }
  };

  const handleEditEvent = (event) => {
    setEditingEvent(event);
    setEventForm({
      title: event.title,
      description: event.description,
      date: event.date,
      time: event.time,
      location: event.location,
      category: event.category
    });
    setImagePreview(event.image);
    setShowEventForm(true);
    setFormErrors({});
  };

  const handleDeleteEvent = async (id) => {
    if (window.confirm('Are you sure you want to delete this event? This action cannot be undone.')) {
      try {
        setLoading(true);
        // In a real app, this would be an API call
        // await adminApi.deleteEvent(id);
        
        // Mock API call
        setTimeout(() => {
          setEvents(events.filter(event => event.id !== id));
          setLoading(false);
        }, 500);
      } catch (err) {
        setError('Failed to delete event');
        setLoading(false);
      }
    }
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const markNotificationAsRead = (id) => {
    setNotifications(notifications.map(notification => 
      notification.id === id ? { ...notification, read: true } : notification
    ));
  };

  const markAllNotificationsAsRead = () => {
    setNotifications(notifications.map(notification => ({ ...notification, read: true })));
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric', 
      year: 'numeric' 
    });
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'upcoming': return darkMode ? 'bg-blue-900 text-blue-300' : 'bg-blue-100 text-blue-800';
      case 'ongoing': return darkMode ? 'bg-green-900 text-green-300' : 'bg-green-100 text-green-800';
      case 'completed': return darkMode ? 'bg-gray-700 text-gray-300' : 'bg-gray-100 text-gray-800';
      default: return darkMode ? 'bg-gray-700 text-gray-300' : 'bg-gray-100 text-gray-800';
    }
  };

  // Dashboard View
  const renderDashboard = () => (
    <div className="space-y-6">
      {/* Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} p-6 rounded-lg shadow`}>
          <div className="flex items-center">
            <div className={`p-3 ${darkMode ? 'bg-blue-900' : 'bg-blue-100'} rounded-lg mr-4`}>
              <CalendarIcon />
            </div>
            <div>
              <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Total Events</p>
              <p className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>{totalEvents}</p>
            </div>
          </div>
        </div>
        
        <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} p-6 rounded-lg shadow`}>
          <div className="flex items-center">
            <div className={`p-3 ${darkMode ? 'bg-green-900' : 'bg-green-100'} rounded-lg mr-4`}>
              <UsersIcon />
            </div>
            <div>
              <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Total Registrations</p>
              <p className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>{totalRegistrations}</p>
            </div>
          </div>
        </div>
        
        <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} p-6 rounded-lg shadow`}>
          <div className="flex items-center">
            <div className={`p-3 ${darkMode ? 'bg-purple-900' : 'bg-purple-100'} rounded-lg mr-4`}>
              <CalendarIcon />
            </div>
            <div>
              <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Upcoming Events</p>
              <p className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>{upcomingEvents}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} p-6 rounded-lg shadow`}>
        <h2 className={`text-lg font-semibold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button 
            onClick={() => setShowEventForm(true)}
            className={`p-4 ${darkMode ? 'bg-blue-900 hover:bg-blue-800' : 'bg-blue-50 hover:bg-blue-100'} rounded-lg text-left transition-colors`}
          >
            <PlusIcon className="h-6 w-6 text-blue-600 mb-2" />
            <p className={`font-medium ${darkMode ? 'text-white' : 'text-gray-900'}`}>Create Event</p>
          </button>
          
          <button 
            onClick={() => setCurrentView('events')}
            className={`p-4 ${darkMode ? 'bg-green-900 hover:bg-green-800' : 'bg-green-50 hover:bg-green-100'} rounded-lg text-left transition-colors`}
          >
            <CalendarIcon className="h-6 w-6 text-green-600 mb-2" />
            <p className={`font-medium ${darkMode ? 'text-white' : 'text-gray-900'}`}>Manage Events</p>
          </button>
          
          <button 
            onClick={() => setCurrentView('analytics')}
            className={`p-4 ${darkMode ? 'bg-purple-900 hover:bg-purple-800' : 'bg-purple-50 hover:bg-purple-100'} rounded-lg text-left transition-colors`}
          >
            <ChartIcon className="h-6 w-6 text-purple-600 mb-2" />
            <p className={`font-medium ${darkMode ? 'text-white' : 'text-gray-900'}`}>View Analytics</p>
          </button>
        </div>
      </div>

      {/* Recent Events */}
      <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} p-6 rounded-lg shadow`}>
        <h2 className={`text-lg font-semibold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Recent Events</h2>
        <div className="space-y-3">
          {events.slice(0, 3).map(event => (
            <div key={event.id} className={`flex items-center justify-between p-3 ${darkMode ? 'bg-gray-700' : 'bg-gray-50'} rounded-lg`}>
              <div>
                <h3 className={`font-medium ${darkMode ? 'text-white' : 'text-gray-900'}`}>{event.title}</h3>
                <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>{formatDate(event.date)} • {event.registrations} registered</p>
              </div>
              <span className={`px-3 py-1 rounded-full text-xs ${getStatusColor(event.status)}`}>
                {event.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  // Events List View
  const renderEvents = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>Events</h2>
        <button 
          onClick={() => setShowEventForm(true)}
          className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          <PlusIcon className="h-5 w-5 mr-2" />
          Create Event
        </button>
      </div>

      {/* Search */}
      <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} p-4 rounded-lg shadow`}>
        <div className="relative">
          <SearchIcon className={`absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 ${darkMode ? 'text-gray-400' : 'text-gray-400'}`} />
          <input
            type="text"
            placeholder="Search events..."
            className={`w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300'}`}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* Loading State */}
      {loading && (
        <div className="flex justify-center items-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
        </div>
      )}

      {/* Events Grid */}
      {!loading && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {events.filter(event => 
            event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            event.description.toLowerCase().includes(searchTerm.toLowerCase())
          ).map(event => (
            <div key={event.id} className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-lg shadow overflow-hidden hover:shadow-lg transition-shadow`}>
              <div className="h-40 bg-gray-200 relative">
                <img src={event.image} alt={event.title} className="w-full h-full object-cover" />
                <div className="absolute top-2 right-2">
                  <span className={`px-3 py-1 rounded-full text-xs ${getStatusColor(event.status)}`}>
                    {event.status}
                  </span>
                </div>
              </div>
              <div className="p-4">
                <h3 className={`font-semibold mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>{event.title}</h3>
                <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'} mb-3 line-clamp-2`}>{event.description}</p>
                <div className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'} mb-4 space-y-1`}>
                  <p>{formatDate(event.date)} at {event.time}</p>
                  <p>{event.location}</p>
                  <p>{event.registrations} registered</p>
                </div>
                <div className="flex space-x-2">
                  <button 
                    onClick={() => handleEditEvent(event)}
                    className={`flex-1 px-3 py-2 ${darkMode ? 'bg-blue-900 hover:bg-blue-800 text-blue-300' : 'bg-blue-100 hover:bg-blue-200 text-blue-700'} rounded transition-colors`}
                  >
                    <EditIcon />
                  </button>
                  <button 
                    onClick={() => handleDeleteEvent(event.id)}
                    className={`flex-1 px-3 py-2 ${darkMode ? 'bg-red-900 hover:bg-red-800 text-red-300' : 'bg-red-100 hover:bg-red-200 text-red-700'} rounded transition-colors`}
                  >
                    <TrashIcon />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );

  // Event Form View
  const renderEventForm = () => (
    <div className="max-w-2xl mx-auto">
      <div className="flex items-center mb-6">
        <button 
          onClick={() => {
            setShowEventForm(false);
            setEditingEvent(null);
            setEventForm({
              title: '',
              description: '',
              date: '',
              time: '',
              location: '',
              category: 'Technology'
            });
            setImageFile(null);
            setImagePreview('');
            setFormErrors({});
          }}
          className={`mr-4 ${darkMode ? 'text-gray-400 hover:text-white' : 'text-gray-600 hover:text-gray-900'} transition-colors`}
        >
          ← Back
        </button>
        <h2 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
          {editingEvent ? 'Edit Event' : 'Create Event'}
        </h2>
      </div>

      <form onSubmit={handleSaveEvent} className={`${darkMode ? 'bg-gray-800' : 'bg-white'} p-6 rounded-lg shadow`}>
        <div className="space-y-4">
          <div>
            <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Event Title</label>
            <input
              type="text"
              className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300'} ${formErrors.title ? 'border-red-500' : ''}`}
              value={eventForm.title}
              onChange={(e) => setEventForm({...eventForm, title: e.target.value})}
              required
            />
            {formErrors.title && <p className="mt-1 text-sm text-red-500">{formErrors.title}</p>}
          </div>
          
          <div>
            <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Description</label>
            <textarea
              className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300'} ${formErrors.description ? 'border-red-500' : ''}`}
              rows={3}
              value={eventForm.description}
              onChange={(e) => setEventForm({...eventForm, description: e.target.value})}
              required
            />
            {formErrors.description && <p className="mt-1 text-sm text-red-500">{formErrors.description}</p>}
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Date</label>
              <input
                type="date"
                className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300'} ${formErrors.date ? 'border-red-500' : ''}`}
                value={eventForm.date}
                onChange={(e) => setEventForm({...eventForm, date: e.target.value})}
                required
              />
              {formErrors.date && <p className="mt-1 text-sm text-red-500">{formErrors.date}</p>}
            </div>
            
            <div>
              <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Time</label>
              <input
                type="time"
                className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300'} ${formErrors.time ? 'border-red-500' : ''}`}
                value={eventForm.time}
                onChange={(e) => setEventForm({...eventForm, time: e.target.value})}
                required
              />
              {formErrors.time && <p className="mt-1 text-sm text-red-500">{formErrors.time}</p>}
            </div>
          </div>
          
          <div>
            <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Location</label>
            <input
              type="text"
              className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300'} ${formErrors.location ? 'border-red-500' : ''}`}
              value={eventForm.location}
              onChange={(e) => setEventForm({...eventForm, location: e.target.value})}
              required
            />
            {formErrors.location && <p className="mt-1 text-sm text-red-500">{formErrors.location}</p>}
          </div>
          
          <div>
            <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Category</label>
            <select
              className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300'}`}
              value={eventForm.category}
              onChange={(e) => setEventForm({...eventForm, category: e.target.value})}
            >
              <option value="Technology">Technology</option>
              <option value="Career">Career</option>
              <option value="Design">Design</option>
              <option value="Workshop">Workshop</option>
            </select>
          </div>
          
          <div>
            <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Event Image</label>
            <div className="space-y-2">
              {imagePreview && (
                <div className="relative">
                  <img src={imagePreview} alt="Event preview" className="w-full h-48 object-cover rounded-lg" />
                  <button
                    type="button"
                    onClick={() => {
                      setImageFile(null);
                      setImagePreview('');
                    }}
                    className="absolute top-2 right-2 p-1 bg-red-500 text-white rounded-full hover:bg-red-600"
                  >
                    <CloseIcon />
                  </button>
                </div>
              )}
              <label className={`block w-full px-4 py-2 border-2 border-dashed rounded-lg cursor-pointer text-center ${darkMode ? 'border-gray-600 hover:border-gray-500' : 'border-gray-300 hover:border-gray-400'} transition-colors`}>
                <span className={darkMode ? 'text-gray-400' : 'text-gray-500'}>
                  {imageFile ? imageFile.name : 'Click to upload image'}
                </span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                />
              </label>
            </div>
          </div>
        </div>
        
        <div className="flex justify-end space-x-3 mt-6">
          <button
            type="button"
            onClick={() => {
              setShowEventForm(false);
              setEditingEvent(null);
            }}
            className={`px-4 py-2 border ${darkMode ? 'border-gray-600 hover:bg-gray-700 text-gray-300' : 'border-gray-300 hover:bg-gray-50 text-gray-700'} rounded-lg transition-colors`}
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center"
            disabled={loading}
          >
            {loading ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-t-2 border-b-2 border-white mr-2"></div>
                Saving...
              </>
            ) : (
              editingEvent ? 'Update' : 'Create'
            )}
          </button>
        </div>
      </form>
    </div>
  );

  // Analytics View
  const renderAnalytics = () => (
    <div className="space-y-6">
      <h2 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>Analytics</h2>
      
      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} p-6 rounded-lg shadow`}>
          <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Total Events</p>
          <p className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>{totalEvents}</p>
        </div>
        <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} p-6 rounded-lg shadow`}>
          <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Total Registrations</p>
          <p className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>{totalRegistrations}</p>
        </div>
        <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} p-6 rounded-lg shadow`}>
          <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Avg Registration</p>
          <p className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            {events.length > 0 ? Math.round(totalRegistrations / events.length) : 0}
          </p>
        </div>
        <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} p-6 rounded-lg shadow`}>
          <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Upcoming Events</p>
          <p className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>{upcomingEvents}</p>
        </div>
      </div>

      {/* Event Performance */}
      <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} p-6 rounded-lg shadow`}>
        <h3 className={`text-lg font-semibold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Event Performance</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className={`border-b ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
                <th className={`text-left py-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Event</th>
                <th className={`text-left py-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Date</th>
                <th className={`text-left py-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Registrations</th>
                <th className={`text-left py-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Status</th>
              </tr>
            </thead>
            <tbody>
              {events.map(event => (
                <tr key={event.id} className={`border-b ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
                  <td className={`py-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>{event.title}</td>
                  <td className={`py-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>{formatDate(event.date)}</td>
                  <td className={`py-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>{event.registrations}</td>
                  <td className="py-2">
                    <span className={`px-2 py-1 rounded-full text-xs ${getStatusColor(event.status)}`}>
                      {event.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Category Distribution */}
      <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} p-6 rounded-lg shadow`}>
        <h3 className={`text-lg font-semibold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Category Distribution</h3>
        <div className="space-y-4">
          {['Technology', 'Career', 'Design', 'Workshop'].map(category => {
            const categoryEvents = events.filter(e => e.category === category);
            const categoryRegistrations = categoryEvents.reduce((sum, event) => sum + event.registrations, 0);
            const percentage = events.length > 0 ? (categoryEvents.length / events.length) * 100 : 0;
            
            return (
              <div key={category}>
                <div className="flex justify-between mb-1">
                  <span className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>{category}</span>
                  <span className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>{categoryEvents.length} events ({percentage.toFixed(0)}%)</span>
                </div>
                <div className={`w-full ${darkMode ? 'bg-gray-700' : 'bg-gray-200'} rounded-full h-2`}>
                  <div 
                    className="bg-blue-600 h-2 rounded-full" 
                    style={{ width: `${percentage}%` }}
                  ></div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );

  return (
    <div className={`min-h-screen ${darkMode ? 'dark bg-gray-900' : 'bg-gray-50'}`}>
      {/* Header */}
      <header className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} shadow-sm border-b`}>
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <h1 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>Club Dashboard</h1>
            <div className="flex items-center space-x-4">
              <button className={`p-2 rounded-lg ${darkMode ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-100 hover:bg-gray-200'} transition-colors`}>
                <SearchIcon />
              </button>
              <div className="relative">
                <button 
                  onClick={() => setShowNotifications(!showNotifications)}
                  className={`p-2 rounded-lg ${darkMode ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-100 hover:bg-gray-200'} transition-colors relative`}
                >
                  <BellIcon />
                  {unreadNotifications > 0 && (
                    <span className="absolute top-0 right-0 h-2 w-2 bg-red-500 rounded-full"></span>
                  )}
                </button>
                
                {showNotifications && (
                  <div className={`absolute right-0 mt-2 w-80 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} rounded-lg shadow-lg border z-10`}>
                    <div className="p-4 border-b border-gray-200 dark:border-gray-700 flex justify-between items-center">
                      <h3 className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>Notifications</h3>
                      <button 
                        onClick={markAllNotificationsAsRead}
                        className="text-sm text-blue-600 hover:text-blue-700"
                      >
                        Mark all as read
                      </button>
                    </div>
                    <div className="max-h-96 overflow-y-auto">
                      {notifications.length > 0 ? (
                        notifications.map(notification => (
                          <div 
                            key={notification.id}
                            className={`p-4 border-b ${darkMode ? 'border-gray-700 hover:bg-gray-700' : 'border-gray-200 hover:bg-gray-50'} cursor-pointer`}
                            onClick={() => markNotificationAsRead(notification.id)}
                          >
                            <p className={`${darkMode ? 'text-white' : 'text-gray-900'} ${!notification.read ? 'font-semibold' : ''}`}>
                              {notification.message}
                            </p>
                            <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'} mt-1`}>{notification.time}</p>
                          </div>
                        ))
                      ) : (
                        <div className="p-4 text-center">
                          <p className={`${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>No notifications</p>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
              <button 
                onClick={() => setDarkMode(!darkMode)}
                className={`p-2 rounded-lg ${darkMode ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-100 hover:bg-gray-200'} transition-colors`}
              >
                {darkMode ? '☀️' : '🌙'}
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className={`w-64 ${darkMode ? 'bg-gray-800' : 'bg-white'} shadow-sm min-h-screen`}>
          <nav className="p-4 space-y-2">
            <button
              onClick={() => setCurrentView('dashboard')}
              className={`w-full flex items-center px-4 py-3 rounded-lg transition-colors ${
                currentView === 'dashboard' 
                  ? darkMode ? 'bg-blue-900 text-blue-300' : 'bg-blue-50 text-blue-600' 
                  : darkMode ? 'hover:bg-gray-700 text-gray-300' : 'hover:bg-gray-100 text-gray-700'
              }`}
            >
              <HomeIcon className="h-5 w-5 mr-3" />
              Dashboard
            </button>
            <button
              onClick={() => setCurrentView('events')}
              className={`w-full flex items-center px-4 py-3 rounded-lg transition-colors ${
                currentView === 'events' 
                  ? darkMode ? 'bg-blue-900 text-blue-300' : 'bg-blue-50 text-blue-600' 
                  : darkMode ? 'hover:bg-gray-700 text-gray-300' : 'hover:bg-gray-100 text-gray-700'
              }`}
            >
              <CalendarIcon className="h-5 w-5 mr-3" />
              Events
            </button>
            <button
              onClick={() => setCurrentView('analytics')}
              className={`w-full flex items-center px-4 py-3 rounded-lg transition-colors ${
                currentView === 'analytics' 
                  ? darkMode ? 'bg-blue-900 text-blue-300' : 'bg-blue-50 text-blue-600' 
                  : darkMode ? 'hover:bg-gray-700 text-gray-300' : 'hover:bg-gray-100 text-gray-700'
              }`}
            >
              <ChartIcon className="h-5 w-5 mr-3" />
              Analytics
            </button>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-8">
          {error && (
            <div className="mb-6 p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg">
              {error}
              <button 
                onClick={() => setError(null)}
                className="ml-4 text-red-700 hover:text-red-900"
              >
                <CloseIcon />
              </button>
            </div>
          )}
          
          {showEventForm ? renderEventForm() : (
            <>
              {currentView === 'dashboard' && renderDashboard()}
              {currentView === 'events' && renderEvents()}
              {currentView === 'analytics' && renderAnalytics()}
            </>
          )}
        </main>
      </div>
    </div>
  );
};

export default ClubDashboard;