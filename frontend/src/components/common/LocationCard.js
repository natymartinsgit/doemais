import React from 'react';
import { FiMapPin, FiClock, FiPhone, FiNavigation, FiHeart, FiUsers } from 'react-icons/fi';

const LocationCard = ({ location, onViewDetails, onGetDirections }) => {
  const handleViewDetails = () => {
    if (onViewDetails) {
      onViewDetails(location);
    }
  };

  const handleGetDirections = () => {
    if (onGetDirections) {
      onGetDirections(location);
    } else {
      // Abrir Google Maps com direções
      const address = encodeURIComponent(`${location.address}, ${location.city}`);
      window.open(`https://www.google.com/maps/dir/?api=1&destination=${address}`, '_blank');
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md border border-gray-200 p-6 hover:shadow-lg transition-shadow">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="text-xl font-bold text-gray-800 mb-1">{location.name}</h3>
          <div className="flex items-center text-gray-600 text-sm">
            <FiMapPin className="mr-1 flex-shrink-0" />
            <span>{location.address}, {location.city}</span>
          </div>
        </div>
        
        {location.urgent && (
          <span className="bg-red-500 text-white px-3 py-1 rounded-full text-xs font-semibold ml-4">
            URGENTE
          </span>
        )}
      </div>

      {/* Contact Info */}
      <div className="space-y-2 mb-4">
        <div className="flex items-center text-gray-600 text-sm">
          <FiPhone className="mr-2 flex-shrink-0" />
          <span>{location.phone}</span>
        </div>
        
        <div className="flex items-center text-gray-600 text-sm">
          <FiClock className="mr-2 flex-shrink-0" />
          <span>{location.hours}</span>
        </div>
      </div>

      {/* Donation Types */}
      <div className="mb-4">
        <p className="text-sm font-semibold text-gray-700 mb-2">Aceita doações de:</p>
        <div className="flex flex-wrap gap-2">
          {location.types.map((type, index) => (
            <span 
              key={index}
              className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-xs font-medium"
            >
              {type}
            </span>
          ))}
        </div>
      </div>

      {/* Stats (if available) */}
      {(location.totalDonations || location.activeVolunteers) && (
        <div className="flex items-center space-x-4 mb-4 text-sm text-gray-600">
          {location.totalDonations && (
            <div className="flex items-center space-x-1">
              <FiHeart className="text-red-500" />
              <span>{location.totalDonations} doações</span>
            </div>
          )}
          
          {location.activeVolunteers && (
            <div className="flex items-center space-x-1">
              <FiUsers className="text-green-500" />
              <span>{location.activeVolunteers} voluntários</span>
            </div>
          )}
        </div>
      )}

      {/* Description (if available) */}
      {location.description && (
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">
          {location.description}
        </p>
      )}

      {/* Action Buttons */}
      <div className="flex space-x-3">
        <button
          onClick={handleViewDetails}
          className="flex-1 bg-blue-500 text-white px-4 py-2 rounded-lg font-semibold hover:bg-blue-600 transition-colors text-sm"
        >
          Ver Detalhes
        </button>
        
        <button
          onClick={handleGetDirections}
          className="flex items-center justify-center bg-gray-100 text-gray-700 px-4 py-2 rounded-lg font-semibold hover:bg-gray-200 transition-colors text-sm"
          title="Como chegar"
        >
          <FiNavigation className="text-lg" />
        </button>
      </div>

      {/* Distance (if available) */}
      {location.distance && (
        <div className="mt-3 pt-3 border-t border-gray-100">
          <p className="text-xs text-gray-500 text-center">
            Aproximadamente {location.distance} de distância
          </p>
        </div>
      )}
    </div>
  );
};

export default LocationCard;