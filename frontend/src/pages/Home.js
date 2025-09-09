import React from 'react';
import { Link } from 'react-router-dom';
import { FiHeart, FiMapPin, FiUsers, FiTrendingUp } from 'react-icons/fi';
import RotatingBanner from '../components/common/RotatingBanner';

const Home = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-red-500 to-pink-600 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Transforme Vidas com Sua
              <span className="block text-yellow-300">Generosidade</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-red-100">
              Conectamos doadores a quem mais precisa. Encontre pontos de doação próximos a você e faça a diferença na sua comunidade.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link 
                to="/onde-doar" 
                className="bg-white text-red-500 px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transition-colors flex items-center space-x-2 shadow-lg"
              >
                <FiMapPin className="text-xl" />
                <span>Onde Doar Agora</span>
              </Link>
              
              <Link 
                to="/clube-doemais" 
                className="border-2 border-white text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white hover:text-red-500 transition-colors flex items-center space-x-2"
              >
                <FiHeart className="text-xl" />
                <span>Junte-se ao Clube</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Rotating Banner */}
      <RotatingBanner />

      {/* Stats Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="bg-white p-8 rounded-lg shadow-md">
              <div className="bg-red-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <FiHeart className="text-red-500 text-2xl" />
              </div>
              <h3 className="text-3xl font-bold text-gray-800 mb-2">10,000+</h3>
              <p className="text-gray-600">Doações Realizadas</p>
            </div>
            
            <div className="bg-white p-8 rounded-lg shadow-md">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <FiMapPin className="text-blue-500 text-2xl" />
              </div>
              <h3 className="text-3xl font-bold text-gray-800 mb-2">500+</h3>
              <p className="text-gray-600">Pontos de Coleta</p>
            </div>
            
            <div className="bg-white p-8 rounded-lg shadow-md">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <FiUsers className="text-green-500 text-2xl" />
              </div>
              <h3 className="text-3xl font-bold text-gray-800 mb-2">25,000+</h3>
              <p className="text-gray-600">Vidas Impactadas</p>
            </div>
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Como Funciona</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Doar nunca foi tão fácil. Siga estes passos simples e faça a diferença hoje mesmo.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-red-500 text-white w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                1
              </div>
              <h3 className="text-xl font-semibold mb-2">Encontre um Local</h3>
              <p className="text-gray-600">
                Use nosso mapa interativo para encontrar pontos de doação próximos a você.
              </p>
            </div>
            
            <div className="text-center">
              <div className="bg-red-500 text-white w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                2
              </div>
              <h3 className="text-xl font-semibold mb-2">Prepare sua Doação</h3>
              <p className="text-gray-600">
                Separe os itens que deseja doar seguindo as orientações do local escolhido.
              </p>
            </div>
            
            <div className="text-center">
              <div className="bg-red-500 text-white w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                3
              </div>
              <h3 className="text-xl font-semibold mb-2">Faça a Diferença</h3>
              <p className="text-gray-600">
                Entregue sua doação e acompanhe o impacto através do nosso sistema de pontos.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-red-500 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">Pronto para Começar?</h2>
          <p className="text-xl mb-8 text-red-100">
            Junte-se a milhares de pessoas que já estão fazendo a diferença.
          </p>
          <Link 
            to="/onde-doar" 
            className="bg-white text-red-500 px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transition-colors inline-flex items-center space-x-2 shadow-lg"
          >
            <FiMapPin className="text-xl" />
            <span>Encontrar Locais de Doação</span>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;