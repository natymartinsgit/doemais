import React, { useState } from 'react';
import { FiMail, FiMapPin, FiBell, FiCheck, FiShield, FiInfo } from 'react-icons/fi';

const CadastroAlertas = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    cep: '',
    interests: [],
    frequency: 'weekly',
    agreePrivacy: false,
    agreeMarketing: false
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const interestOptions = [
    'Campanhas Urgentes',
    'Novos Pontos de Doação',
    'Eventos de Arrecadação',
    'Oportunidades de Voluntariado',
    'Relatórios de Impacto',
    'Dicas de Doação'
  ];

  const frequencyOptions = [
    { value: 'daily', label: 'Diário' },
    { value: 'weekly', label: 'Semanal' },
    { value: 'monthly', label: 'Mensal' },
    { value: 'urgent', label: 'Apenas Urgentes' }
  ];

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    });
  };

  const handleInterestToggle = (interest) => {
    const updatedInterests = formData.interests.includes(interest)
      ? formData.interests.filter(i => i !== interest)
      : [...formData.interests, interest];
    
    setFormData({
      ...formData,
      interests: updatedInterests
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simular envio do formulário
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="max-w-md mx-auto bg-white rounded-lg shadow-md p-8 text-center">
          <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
            <FiCheck className="text-green-500 text-2xl" />
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Cadastro Realizado!</h2>
          <p className="text-gray-600 mb-6">
            Você foi cadastrado com sucesso em nossa lista de alertas. Em breve começará a receber notificações sobre oportunidades de doação na sua região.
          </p>
          <button
            onClick={() => setIsSubmitted(false)}
            className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg transition-colors"
          >
            Voltar
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto">
            <FiBell className="text-5xl mx-auto mb-4" />
            <h1 className="text-4xl font-bold mb-4">Cadastro para Alertas</h1>
            <p className="text-xl text-blue-100">
              Receba notificações sobre oportunidades de doação, campanhas urgentes e novos pontos de coleta na sua região.
            </p>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Por que se cadastrar?</h2>
            <p className="text-xl text-gray-600">
              Mantenha-se informado sobre as melhores oportunidades para fazer a diferença
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-red-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <FiBell className="text-red-500 text-2xl" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Alertas Personalizados</h3>
              <p className="text-gray-600">
                Receba notificações sobre campanhas que mais interessam a você.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <FiMapPin className="text-blue-500 text-2xl" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Proximidade</h3>
              <p className="text-gray-600">
                Descubra oportunidades de doação próximas ao seu CEP.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <FiInfo className="text-green-500 text-2xl" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Informações Relevantes</h3>
              <p className="text-gray-600">
                Receba dicas e informações sobre como doar de forma mais efetiva.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Registration Form */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-md p-8">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-2">Cadastre-se para Receber Alertas</h2>
              <p className="text-gray-600">
                Preencha as informações abaixo para personalizar seus alertas
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Personal Info */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Nome Completo *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Seu nome completo"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    E-mail *
                  </label>
                  <div className="relative">
                    <FiMail className="absolute left-3 top-3 text-gray-400" />
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="seu@email.com"
                      required
                    />
                  </div>
                </div>
              </div>

              {/* Location */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  CEP *
                </label>
                <div className="relative max-w-xs">
                  <FiMapPin className="absolute left-3 top-3 text-gray-400" />
                  <input
                    type="text"
                    name="cep"
                    value={formData.cep}
                    onChange={handleInputChange}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="00000-000"
                    maxLength="9"
                    required
                  />
                </div>
                <p className="text-sm text-gray-500 mt-1">
                  Usaremos seu CEP para enviar alertas sobre oportunidades próximas a você
                </p>
              </div>

              {/* Interests */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Tipos de Alertas de Interesse *
                </label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {interestOptions.map((interest) => (
                    <label key={interest} className="flex items-center space-x-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={formData.interests.includes(interest)}
                        onChange={() => handleInterestToggle(interest)}
                        className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                      />
                      <span className="text-sm text-gray-700">{interest}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Frequency */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Frequência dos Alertas *
                </label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {frequencyOptions.map((option) => (
                    <label key={option.value} className="flex items-center space-x-2 cursor-pointer">
                      <input
                        type="radio"
                        name="frequency"
                        value={option.value}
                        checked={formData.frequency === option.value}
                        onChange={handleInputChange}
                        className="text-blue-600 focus:ring-blue-500"
                      />
                      <span className="text-sm text-gray-700">{option.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* LGPD Section */}
              <div className="bg-gray-50 p-6 rounded-lg">
                <div className="flex items-start space-x-3 mb-4">
                  <FiShield className="text-blue-500 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-gray-800 mb-2">Proteção de Dados Pessoais</h3>
                    <p className="text-sm text-gray-600 mb-4">
                      Em conformidade com a Lei Geral de Proteção de Dados (LGPD), informamos como seus dados serão utilizados:
                    </p>
                    <ul className="text-sm text-gray-600 space-y-1 mb-4">
                      <li>• <strong>Finalidade:</strong> Envio de alertas sobre oportunidades de doação</li>
                      <li>• <strong>Dados coletados:</strong> Nome, e-mail, CEP e preferências</li>
                      <li>• <strong>Compartilhamento:</strong> Não compartilhamos seus dados com terceiros</li>
                      <li>• <strong>Direitos:</strong> Você pode solicitar exclusão, correção ou portabilidade dos seus dados</li>
                    </ul>
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="flex items-start space-x-3 cursor-pointer">
                    <input
                      type="checkbox"
                      name="agreePrivacy"
                      checked={formData.agreePrivacy}
                      onChange={handleInputChange}
                      className="mt-1 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                      required
                    />
                    <span className="text-sm text-gray-700">
                      <strong>Concordo com o tratamento dos meus dados pessoais</strong> conforme descrito acima e 
                      na <a href="#" className="text-blue-600 hover:underline">Política de Privacidade</a>. 
                      Entendo que posso revogar este consentimento a qualquer momento. *
                    </span>
                  </label>

                  <label className="flex items-start space-x-3 cursor-pointer">
                    <input
                      type="checkbox"
                      name="agreeMarketing"
                      checked={formData.agreeMarketing}
                      onChange={handleInputChange}
                      className="mt-1 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                    />
                    <span className="text-sm text-gray-700">
                      Concordo em receber comunicações promocionais e informativos sobre a plataforma DoeMais 
                      (opcional - você pode alterar esta preferência a qualquer momento).
                    </span>
                  </label>
                </div>
              </div>

              {/* Submit Button */}
              <div className="text-center">
                <button
                  type="submit"
                  disabled={!formData.agreePrivacy || formData.interests.length === 0}
                  className="bg-blue-500 hover:bg-blue-600 disabled:bg-gray-300 disabled:cursor-not-allowed text-white px-8 py-3 rounded-lg font-medium transition-colors"
                >
                  Cadastrar para Alertas
                </button>
                <p className="text-sm text-gray-500 mt-2">
                  Você receberá um e-mail de confirmação após o cadastro
                </p>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Additional Info */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">Perguntas Frequentes</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="font-semibold text-gray-800 mb-2">Como posso cancelar os alertas?</h3>
                <p className="text-sm text-gray-600 mb-4">
                  Você pode cancelar a qualquer momento clicando no link "Descadastrar" presente em todos os e-mails de alerta.
                </p>
              </div>
              
              <div>
                <h3 className="font-semibold text-gray-800 mb-2">Meus dados estão seguros?</h3>
                <p className="text-sm text-gray-600 mb-4">
                  Sim, seguimos rigorosamente a LGPD e utilizamos criptografia para proteger suas informações pessoais.
                </p>
              </div>
              
              <div>
                <h3 className="font-semibold text-gray-800 mb-2">Posso alterar minhas preferências?</h3>
                <p className="text-sm text-gray-600 mb-4">
                  Sim, você pode atualizar suas preferências de alertas a qualquer momento através do link nos e-mails.
                </p>
              </div>
              
              <div>
                <h3 className="font-semibold text-gray-800 mb-2">Com que frequência receberei alertas?</h3>
                <p className="text-sm text-gray-600 mb-4">
                  Depende da frequência escolhida e da disponibilidade de oportunidades na sua região.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CadastroAlertas;