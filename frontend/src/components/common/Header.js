import React from 'react';
import { Link } from 'react-router-dom';
import { FiHeart, FiMapPin, FiUser, FiUsers } from 'react-icons/fi';

const Header = () => {
  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <FiHeart className="text-red-500 text-2xl" />
            <span className="text-2xl font-bold text-gray-800">DoeMais</span>
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link 
              to="/" 
              className="text-gray-600 hover:text-red-500 transition-colors font-medium"
            >
              Home
            </Link>
            <Link 
              to="/onde-doar" 
              className="flex items-center space-x-1 text-gray-600 hover:text-red-500 transition-colors font-medium"
            >
              <FiMapPin className="text-sm" />
              <span>Onde Doar</span>
            </Link>
            <Link 
              to="/clube-doemais" 
              className="flex items-center space-x-1 text-gray-600 hover:text-red-500 transition-colors font-medium"
            >
              <FiUser className="text-sm" />
              <span>Clube DoeMais</span>
            </Link>
            <Link 
              to="/seja-parceiro" 
              className="flex items-center space-x-1 text-gray-600 hover:text-red-500 transition-colors font-medium"
            >
              <FiUsers className="text-sm" />
              <span>Seja Parceiro</span>
            </Link>
          </nav>

          {/* CTA Button */}
          <Link 
            to="/onde-doar" 
            className="bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded-full font-semibold transition-colors"
          >
            Doar Agora
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;