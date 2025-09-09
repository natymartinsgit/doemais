import React, { useState, useEffect } from 'react';
import { FiChevronLeft, FiChevronRight, FiHeart, FiUsers, FiGift } from 'react-icons/fi';

const RotatingBanner = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const banners = [
    {
      id: 1,
      title: 'Transforme Vidas com Sua Doação',
      subtitle: 'Cada gesto de solidariedade faz a diferença',
      description: 'Junte-se a milhares de pessoas que já estão mudando o mundo através da generosidade.',
      bgColor: 'from-purple-600 to-blue-600',
      icon: FiHeart,
      cta: 'Doar Agora',
      ctaLink: '/onde-doar'
    },
    {
      id: 2,
      title: 'Conectamos Quem Quer Ajudar',
      subtitle: 'A maior rede de doações do Brasil',
      description: 'Encontre facilmente onde doar e acompanhe o impacto das suas contribuições.',
      bgColor: 'from-green-500 to-teal-600',
      icon: FiUsers,
      cta: 'Encontrar Locais',
      ctaLink: '/onde-doar'
    },
    {
      id: 3,
      title: 'Ganhe Pontos e Reconhecimento',
      subtitle: 'Clube DoeMais - Exclusivo para doadores',
      description: 'Acompanhe suas doações, ganhe pontos e faça parte de uma comunidade especial.',
      bgColor: 'from-orange-500 to-red-600',
      icon: FiGift,
      cta: 'Entrar no Clube',
      ctaLink: '/clube-doemais'
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % banners.length);
    }, 5000); // Muda a cada 5 segundos

    return () => clearInterval(timer);
  }, [banners.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % banners.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + banners.length) % banners.length);
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  const currentBanner = banners[currentSlide];
  const IconComponent = currentBanner.icon;

  return (
    <section className="relative overflow-hidden">
      <div className={`bg-gradient-to-r ${currentBanner.bgColor} text-white py-20 transition-all duration-1000 ease-in-out`}>
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="mb-6">
              <IconComponent className="text-6xl mx-auto mb-4 opacity-80" />
            </div>
            
            <h2 className="text-4xl md:text-5xl font-bold mb-4 animate-pulse">
              {currentBanner.title}
            </h2>
            
            <p className="text-xl md:text-2xl mb-4 text-white/90 animate-pulse">
              {currentBanner.subtitle}
            </p>
            
            <p className="text-lg mb-8 text-white/80 max-w-2xl mx-auto animate-pulse">
              {currentBanner.description}
            </p>
            
            <a 
              href={currentBanner.ctaLink}
              className="bg-white text-gray-800 px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transition-colors inline-flex items-center space-x-2 shadow-lg animate-bounce"
            >
              <span>{currentBanner.cta}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white p-3 rounded-full transition-colors backdrop-blur-sm"
        aria-label="Banner anterior"
      >
        <FiChevronLeft className="text-xl" />
      </button>
      
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white p-3 rounded-full transition-colors backdrop-blur-sm"
        aria-label="Próximo banner"
      >
        <FiChevronRight className="text-xl" />
      </button>

      {/* Dots Indicator */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-2">
        {banners.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-3 h-3 rounded-full transition-colors ${
              index === currentSlide ? 'bg-white' : 'bg-white/50'
            }`}
            aria-label={`Ir para banner ${index + 1}`}
          />
        ))}
      </div>

      {/* Progress Bar */}
      <div className="absolute bottom-0 left-0 w-full h-1 bg-white/20">
        <div 
          className="h-full bg-white transition-all duration-1000 ease-linear"
          style={{ 
            width: `${((currentSlide + 1) / banners.length) * 100}%`
          }}
        />
      </div>


    </section>
  );
};

export default RotatingBanner;