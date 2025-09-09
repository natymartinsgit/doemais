import React, { useState } from 'react';
import { FiUser, FiMail, FiLock, FiHeart, FiTrendingUp, FiGift, FiCalendar } from 'react-icons/fi';

const ClubeDoeMais = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  // Mock user data
  const userData = {
    name: 'Maria Silva',
    email: 'maria@email.com',
    points: 1250,
    level: 'Doador Ouro',
    donations: [
      {
        id: 1,
        date: '2024-01-15',
        location: 'Centro de Doações São Paulo',
        items: 'Roupas (5 peças)',
        points: 50
      },
      {
        id: 2,
        date: '2024-01-10',
        location: 'ONG Esperança',
        items: 'Alimentos (3kg)',
        points: 75
      },
      {
        id: 3,
        date: '2024-01-05',
        location: 'Casa de Apoio Vida Nova',
        items: 'Brinquedos (2 unidades)',
        points: 40
      }
    ]
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simular login/cadastro
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setFormData({ name: '', email: '', password: '', confirmPassword: '' });
  };

  if (isLoggedIn) {
    return (
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <section className="bg-gradient-to-r from-red-500 to-pink-600 text-white py-12">
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold mb-2">Bem-vindo, {userData.name}!</h1>
                <p className="text-red-100">Obrigado por fazer parte do Clube DoeMais</p>
              </div>
              <button
                onClick={handleLogout}
                className="bg-white text-red-500 px-4 py-2 rounded-lg font-medium hover:bg-gray-100 transition-colors"
              >
                Sair
              </button>
            </div>
          </div>
        </section>

        {/* Stats Cards */}
        <section className="py-8">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="bg-white rounded-lg shadow-md p-6 text-center">
                <div className="bg-yellow-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FiTrendingUp className="text-yellow-600 text-2xl" />
                </div>
                <h3 className="text-2xl font-bold text-gray-800">{userData.points}</h3>
                <p className="text-gray-600">Pontos Acumulados</p>
              </div>
              
              <div className="bg-white rounded-lg shadow-md p-6 text-center">
                <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FiGift className="text-purple-600 text-2xl" />
                </div>
                <h3 className="text-2xl font-bold text-gray-800">{userData.level}</h3>
                <p className="text-gray-600">Nível Atual</p>
              </div>
              
              <div className="bg-white rounded-lg shadow-md p-6 text-center">
                <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FiHeart className="text-green-600 text-2xl" />
                </div>
                <h3 className="text-2xl font-bold text-gray-800">{userData.donations.length}</h3>
                <p className="text-gray-600">Doações Realizadas</p>
              </div>
            </div>
          </div>
        </section>

        {/* Donation History */}
        <section className="py-8">
          <div className="container mx-auto px-4">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Histórico de Doações</h2>
            
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Data
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Local
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Itens Doados
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Pontos
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {userData.donations.map((donation) => (
                      <tr key={donation.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <FiCalendar className="text-gray-400 mr-2" />
                            <span className="text-sm text-gray-900">
                              {new Date(donation.date).toLocaleDateString('pt-BR')}
                            </span>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="text-sm text-gray-900">{donation.location}</div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="text-sm text-gray-900">{donation.items}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                            +{donation.points} pts
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>

        {/* Points System Info */}
        <section className="py-8">
          <div className="container mx-auto px-4">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-4">Como Funciona o Sistema de Pontos</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold text-gray-700 mb-2">Ganhe Pontos:</h4>
                  <ul className="space-y-1 text-sm text-gray-600">
                    <li>• Roupas: 10 pontos por peça</li>
                    <li>• Alimentos: 25 pontos por kg</li>
                    <li>• Brinquedos: 20 pontos por unidade</li>
                    <li>• Móveis: 50 pontos por peça</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-700 mb-2">Níveis de Doador:</h4>
                  <ul className="space-y-1 text-sm text-gray-600">
                    <li>• Bronze: 0-499 pontos</li>
                    <li>• Prata: 500-999 pontos</li>
                    <li>• Ouro: 1000-1999 pontos</li>
                    <li>• Diamante: 2000+ pontos</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-red-500 to-pink-600 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold mb-4">Clube DoeMais</h1>
          <p className="text-xl text-red-100 max-w-2xl mx-auto">
            Junte-se ao nosso clube exclusivo e acompanhe suas doações, ganhe pontos e faça parte de uma comunidade que transforma vidas.
          </p>
        </div>
      </section>

      {/* Login/Register Form */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-md mx-auto bg-white rounded-lg shadow-md p-8">
            <div className="text-center mb-8">
              <div className="bg-red-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <FiHeart className="text-red-500 text-2xl" />
              </div>
              <h2 className="text-2xl font-bold text-gray-800">
                {isLogin ? 'Entrar no Clube' : 'Cadastrar-se'}
              </h2>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {!isLogin && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Nome Completo
                  </label>
                  <div className="relative">
                    <FiUser className="absolute left-3 top-3 text-gray-400" />
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
                      placeholder="Seu nome completo"
                      required
                    />
                  </div>
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  E-mail
                </label>
                <div className="relative">
                  <FiMail className="absolute left-3 top-3 text-gray-400" />
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
                    placeholder="seu@email.com"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Senha
                </label>
                <div className="relative">
                  <FiLock className="absolute left-3 top-3 text-gray-400" />
                  <input
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleInputChange}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
                    placeholder="Sua senha"
                    required
                  />
                </div>
              </div>

              {!isLogin && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Confirmar Senha
                  </label>
                  <div className="relative">
                    <FiLock className="absolute left-3 top-3 text-gray-400" />
                    <input
                      type="password"
                      name="confirmPassword"
                      value={formData.confirmPassword}
                      onChange={handleInputChange}
                      className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
                      placeholder="Confirme sua senha"
                      required
                    />
                  </div>
                </div>
              )}

              <button
                type="submit"
                className="w-full bg-red-500 hover:bg-red-600 text-white py-3 rounded-lg font-medium transition-colors"
              >
                {isLogin ? 'Entrar' : 'Cadastrar'}
              </button>
            </form>

            <div className="text-center mt-6">
              <button
                onClick={() => setIsLogin(!isLogin)}
                className="text-red-500 hover:text-red-600 font-medium"
              >
                {isLogin ? 'Não tem conta? Cadastre-se' : 'Já tem conta? Faça login'}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Benefícios do Clube</h2>
            <p className="text-xl text-gray-600">
              Descubra todas as vantagens de ser um membro do Clube DoeMais
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <FiTrendingUp className="text-blue-500 text-2xl" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Sistema de Pontos</h3>
              <p className="text-gray-600">
                Ganhe pontos a cada doação e acompanhe seu impacto na comunidade.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <FiGift className="text-green-500 text-2xl" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Recompensas Exclusivas</h3>
              <p className="text-gray-600">
                Troque seus pontos por benefícios e reconhecimentos especiais.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <FiHeart className="text-purple-500 text-2xl" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Histórico Completo</h3>
              <p className="text-gray-600">
                Acompanhe todas suas doações e veja o impacto que você causa.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ClubeDoeMais;