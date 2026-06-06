// EventModal.jsx
import React from 'react';
import { XMarkIcon, CalendarIcon, MapPinIcon, BuildingOfficeIcon, UserGroupIcon } from '@heroicons/react/24/outline';

const EventModal = ({ event, onClose, onRegister, isRegistered }) => {
  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  const handleRegister = () => {
    onRegister(event.id);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex items-center justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
        {/* Background overlay */}
        <div 
          className="fixed inset-0 bg-gray-500 bg-opacity-75 dark:bg-opacity-80 transition-opacity"
          onClick={onClose}
        ></div>

        {/* Modal panel */}
        <div className="inline-block align-bottom bg-white dark:bg-gray-800 rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-3xl sm:w-full">
          {/* Modal Header */}
          <div className="relative">
            <img 
              src={event.banner} 
              alt={event.title} 
              className="w-full h-64 object-cover"
            />
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 rounded-full bg-white dark:bg-gray-800 bg-opacity-80 text-gray-800 dark:text-white hover:bg-opacity-100 transition-all duration-200"
            >
              <XMarkIcon className="h-6 w-6" />
            </button>
          </div>

          {/* Modal Content */}
          <div className="px-6 py-4">
            <div className="flex items-center mb-3">
              <BuildingOfficeIcon className="h-5 w-5 text-gray-500 dark:text-gray-400 mr-2" />
              <span className="text-lg font-medium text-gray-600 dark:text-gray-400">{event.club}</span>
              <span className="ml-3 px-2 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-xs rounded-full">
                {event.category}
              </span>
            </div>
            
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              {event.title}
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div className="flex items-center text-gray-600 dark:text-gray-300">
                <CalendarIcon className="h-5 w-5 mr-2" />
                <div>
                  <p className="font-medium">{formatDate(event.date)}</p>
                  <p className="text-sm">{event.time}</p>
                </div>
              </div>
              
              <div className="flex items-center text-gray-600 dark:text-gray-300">
                <MapPinIcon className="h-5 w-5 mr-2" />
                <div>
                  <p className="font-medium">{event.venue}</p>
                  <p className="text-sm">{event.location}</p>
                </div>
              </div>
            </div>
            
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">About This Event</h3>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                {event.description}
              </p>
            </div>
            
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">What to Expect</h3>
              <ul className="list-disc list-inside text-gray-600 dark:text-gray-300 space-y-1">
                <li>Networking opportunities with fellow students</li>
                <li>Interactive activities and engaging content</li>
                <li>Learn new skills and gain valuable insights</li>
                <li>Refreshments will be provided</li>
              </ul>
            </div>
            
            <div className="flex items-center text-gray-600 dark:text-gray-300 mb-6">
              <UserGroupIcon className="h-5 w-5 mr-2" />
              <span>{Math.floor(Math.random() * 50) + 20} students registered</span>
            </div>
            
            {/* Action Buttons */}
            <div className="flex space-x-3">
              <button
                onClick={handleRegister}
                disabled={isRegistered}
                className={`flex-1 px-6 py-3 rounded-md font-medium transition-colors duration-200 ${
                  isRegistered 
                    ? 'bg-green-500 text-white cursor-not-allowed' 
                    : 'bg-blue-600 text-white hover:bg-blue-700'
                }`}
              >
                {isRegistered ? 'You Are Registered' : 'Register for This Event'}
              </button>
              
              <button
                onClick={onClose}
                className="px-6 py-3 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-white rounded-md font-medium hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors duration-200"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventModal;