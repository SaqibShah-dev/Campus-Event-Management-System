// EventCard.jsx
import React from 'react';
import { CalendarIcon, MapPinIcon, BuildingOfficeIcon } from '@heroicons/react/24/outline';

const EventCard = ({ event, onViewDetails, onRegister, isRegistered }) => {
  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300">
      {/* Event Banner */}
      <div className="h-48 overflow-hidden">
        <img 
          src={event.banner} 
          alt={event.title} 
          className="w-full h-full object-cover"
        />
      </div>

      {/* Event Details */}
      <div className="p-5">
        <div className="flex items-center mb-2">
          <BuildingOfficeIcon className="h-4 w-4 text-gray-500 dark:text-gray-400 mr-1" />
          <span className="text-sm text-gray-500 dark:text-gray-400">{event.club}</span>
        </div>
        
        <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
          {event.title}
        </h3>
        
        <div className="flex items-center mb-2 text-gray-600 dark:text-gray-300">
          <CalendarIcon className="h-4 w-4 mr-2" />
          <span className="text-sm">{formatDate(event.date)} at {event.time}</span>
        </div>
        
        <div className="flex items-center mb-4 text-gray-600 dark:text-gray-300">
          <MapPinIcon className="h-4 w-4 mr-2" />
          <span className="text-sm">{event.venue}, {event.location}</span>
        </div>
        
        <p className="text-gray-600 dark:text-gray-300 text-sm mb-4 line-clamp-2">
          {event.description}
        </p>
        
        {/* Action Buttons */}
        <div className="flex space-x-2">
          <button
            onClick={() => onViewDetails(event)}
            className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors duration-200"
          >
            View Details
          </button>
          
          <button
            onClick={() => onRegister(event.id)}
            disabled={isRegistered}
            className={`flex-1 px-4 py-2 rounded-md transition-colors duration-200 ${
              isRegistered 
                ? 'bg-green-500 text-white cursor-not-allowed' 
                : 'bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-white hover:bg-gray-300 dark:hover:bg-gray-600'
            }`}
          >
            {isRegistered ? 'Registered' : 'Register'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default EventCard;