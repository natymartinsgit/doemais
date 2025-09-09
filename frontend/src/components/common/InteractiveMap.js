import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { FiMapPin, FiClock, FiPhone, FiNavigation } from 'react-icons/fi';

// Fix para os ícones do Leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Ícone customizado para locais de doação
const donationIcon = new L.Icon({
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

const InteractiveMap = ({ locations, center, onLocationSelect }) => {
  const [map, setMap] = useState(null);

  // Dados mock de locais de doação
  const defaultLocations = [
    {
      id: 1,
      name: 'Casa de Apoio São Vicente',
      address: 'Rua das Flores, 123 - Centro',
      city: 'São Paulo',
      cep: '01234-567',
      phone: '(11) 1234-5678',
      hours: 'Seg-Sex: 8h às 17h',
      types: ['Roupas', 'Alimentos', 'Brinquedos'],
      lat: -23.5505,
      lng: -46.6333,
      urgent: true
    },
    {
      id: 2,
      name: 'Instituto Esperança',
      address: 'Av. Paulista, 456 - Bela Vista',
      city: 'São Paulo',
      cep: '01310-100',
      phone: '(11) 2345-6789',
      hours: 'Seg-Dom: 9h às 18h',
      types: ['Alimentos', 'Produtos de Higiene'],
      lat: -23.5618,
      lng: -46.6565,
      urgent: false
    },
    {
      id: 3,
      name: 'Lar dos Idosos Felicidade',
      address: 'Rua da Consolação, 789 - Consolação',
      city: 'São Paulo',
      cep: '01302-001',
      phone: '(11) 3456-7890',
      hours: 'Seg-Sex: 9h às 16h',
      types: ['Roupas', 'Medicamentos', 'Fraldas'],
      lat: -23.5489,
      lng: -46.6388,
      urgent: false
    },
    {
      id: 4,
      name: 'Creche Mundo Infantil',
      address: 'Rua Augusta, 321 - Jardins',
      city: 'São Paulo',
      cep: '01305-000',
      phone: '(11) 4567-8901',
      hours: 'Seg-Sex: 7h às 19h',
      types: ['Brinquedos', 'Roupas Infantis', 'Livros'],
      lat: -23.5558,
      lng: -46.6396,
      urgent: true
    },
    {
      id: 5,
      name: 'Banco de Alimentos Solidário',
      address: 'Rua Liberdade, 654 - Liberdade',
      city: 'São Paulo',
      cep: '01503-001',
      phone: '(11) 5678-9012',
      hours: 'Seg-Sáb: 6h às 14h',
      types: ['Alimentos', 'Cestas Básicas'],
      lat: -23.5587,
      lng: -46.6347,
      urgent: false
    }
  ];

  const mapLocations = locations || defaultLocations;
  const mapCenter = center || [-23.5505, -46.6333]; // São Paulo como padrão

  useEffect(() => {
    if (map && mapLocations.length > 0) {
      // Ajustar o zoom para mostrar todos os marcadores
      const group = new L.featureGroup(mapLocations.map(location => 
        L.marker([location.lat, location.lng])
      ));
      map.fitBounds(group.getBounds().pad(0.1));
    }
  }, [map, mapLocations]);

  const handleMarkerClick = (location) => {
    if (onLocationSelect) {
      onLocationSelect(location);
    }
  };

  return (
    <div className="w-full h-96 rounded-lg overflow-hidden shadow-lg border border-gray-200">
      <MapContainer
        center={mapCenter}
        zoom={13}
        style={{ height: '100%', width: '100%' }}
        whenCreated={setMap}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        
        {mapLocations.map((location) => (
          <Marker
            key={location.id}
            position={[location.lat, location.lng]}
            icon={donationIcon}
            eventHandlers={{
              click: () => handleMarkerClick(location)
            }}
          >
            <Popup className="custom-popup">
              <div className="p-2 min-w-64">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-bold text-lg text-gray-800 pr-2">
                    {location.name}
                  </h3>
                  {location.urgent && (
                    <span className="bg-red-500 text-white px-2 py-1 rounded-full text-xs font-semibold">
                      URGENTE
                    </span>
                  )}
                </div>
                
                <div className="space-y-2 text-sm text-gray-600">
                  <div className="flex items-start space-x-2">
                    <FiMapPin className="text-gray-500 mt-0.5 flex-shrink-0" />
                    <div>
                      <p>{location.address}</p>
                      <p>{location.city} - {location.cep}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <FiPhone className="text-gray-500 flex-shrink-0" />
                    <span>{location.phone}</span>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <FiClock className="text-gray-500 flex-shrink-0" />
                    <span>{location.hours}</span>
                  </div>
                  
                  <div className="mt-3">
                    <p className="font-semibold text-gray-700 mb-1">Aceita:</p>
                    <div className="flex flex-wrap gap-1">
                      {location.types.map((type, index) => (
                        <span 
                          key={index}
                          className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs"
                        >
                          {type}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <div className="mt-3 pt-2 border-t border-gray-200">
                    <button 
                      onClick={() => handleMarkerClick(location)}
                      className="w-full bg-blue-500 text-white px-3 py-2 rounded-lg text-sm font-semibold hover:bg-blue-600 transition-colors flex items-center justify-center space-x-1"
                    >
                      <FiNavigation className="text-sm" />
                      <span>Ver Detalhes</span>
                    </button>
                  </div>
                </div>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
      
      <style jsx global>{`
        .custom-popup .leaflet-popup-content-wrapper {
          border-radius: 8px;
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
        }
        
        .custom-popup .leaflet-popup-content {
          margin: 0;
          padding: 0;
        }
        
        .custom-popup .leaflet-popup-tip {
          background: white;
        }
      `}</style>
    </div>
  );
};

export default InteractiveMap;