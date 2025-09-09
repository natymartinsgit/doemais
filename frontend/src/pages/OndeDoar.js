import React, { useState } from 'react';
import { FiSearch, FiMapPin, FiClock, FiPhone, FiNavigation } from 'react-icons/fi';
import InteractiveMap from '../components/common/InteractiveMap';
import LocationCard from '../components/common/LocationCard';

const OndeDoar = () => {
  const [cep, setCep] = useState('');
  const [searchResults, setSearchResults] = useState([]);

  // Mock data para demonstração
  const mockLocations = [
    {
      id: 1,
      name: 'Centro de Doações São Paulo',
      address: 'Rua das Flores, 123 - Centro, São Paulo - SP',
      phone: '(11) 3333-4444',
      hours: 'Seg-Sex: 8h às 18h | Sáb: 8h às 12h',
      distance: '0.5 km',
      types: ['Roupas', 'Alimentos', 'Brinquedos']
    },
    {
      id: 2,
      name: 'ONG Esperança',
      address: 'Av. Paulista, 456 - Bela Vista, São Paulo - SP',
      phone: '(11) 5555-6666',
      hours: 'Seg-Dom: 9h às 17h',
      distance: '1.2 km',
      types: ['Roupas', 'Móveis', 'Eletrodomésticos']
    },
    {
      id: 3,
      name: 'Casa de Apoio Vida Nova',
      address: 'Rua da Esperança, 789 - Vila Madalena, São Paulo - SP',
      phone: '(11) 7777-8888',
      hours: 'Seg-Sex: 9h às 16h',
      distance: '2.1 km',
      types: ['Alimentos', 'Produtos de Higiene', 'Medicamentos']
    }
  ];

  const handleSearch = (e) => {
    e.preventDefault();
    if (cep.length >= 5) {
      setSearchResults(mockLocations);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header Section */}
      <section className="bg-white py-12">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gray-800 mb-4">Onde Doar</h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Encontre pontos de doação próximos a você e faça a diferença na sua comunidade.
            </p>
          </div>

          {/* Search Form */}
          <div className="max-w-md mx-auto">
            <form onSubmit={handleSearch} className="flex">
              <div className="flex-1 relative">
                <input
                  type="text"
                  placeholder="Digite seu CEP (ex: 01234-567)"
                  value={cep}
                  onChange={(e) => setCep(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
                  maxLength="9"
                />
              </div>
              <button
                type="submit"
                className="bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-r-lg transition-colors flex items-center space-x-2"
              >
                <FiSearch className="text-lg" />
                <span className="hidden sm:inline">Buscar</span>
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Mapa Interativo */}
      <section className="py-8">
        <div className="container mx-auto px-4">
          <InteractiveMap 
            locations={searchResults}
            onLocationSelect={(location) => {
              // Scroll para os resultados quando um local for selecionado
              document.getElementById('search-results')?.scrollIntoView({ 
                behavior: 'smooth' 
              });
            }}
          />
        </div>
      </section>

      {/* Search Results */}
      {searchResults.length > 0 && (
        <section id="search-results" className="py-8">
          <div className="container mx-auto px-4">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">
              Locais de Doação Próximos
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {searchResults.map((location) => (
                <LocationCard 
                  key={location.id}
                  location={location}
                  onViewDetails={(loc) => {
                    // Aqui poderia abrir um modal com mais detalhes
                    console.log('Ver detalhes de:', loc.name);
                  }}
                  onGetDirections={(loc) => {
                    // Abrir Google Maps com direções
                    const address = encodeURIComponent(loc.address);
                    window.open(`https://www.google.com/maps/dir/?api=1&destination=${address}`, '_blank');
                  }}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* No Results Message */}
      {cep && searchResults.length === 0 && (
        <section className="py-8">
          <div className="container mx-auto px-4 text-center">
            <div className="bg-white rounded-lg shadow-md p-8 max-w-md mx-auto">
              <FiMapPin className="text-gray-400 text-4xl mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-800 mb-2">
                Digite um CEP para buscar
              </h3>
              <p className="text-gray-600">
                Encontraremos os pontos de doação mais próximos a você.
              </p>
            </div>
          </div>
        </section>
      )}
    </div>
  );
};

export default OndeDoar;