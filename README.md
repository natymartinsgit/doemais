# DoeMais 🤝

Plataforma web para facilitar doações e conectar doadores com organizações que precisam de ajuda.

## 📋 Sobre o Projeto

O DoeMais é uma aplicação fullstack que permite:
- Encontrar locais de doação próximos
- Cadastrar-se como doador no Clube DoeMais
- Organizações se tornarem parceiras
- Receber alertas sobre campanhas urgentes
- Visualizar mapa interativo com pontos de doação

## 🚀 Tecnologias Utilizadas

### Frontend
- React 18
- React Router DOM
- Tailwind CSS
- Leaflet (Mapas interativos)
- React Icons
- React Leaflet

### Backend
- Node.js
- NestJS
- TypeScript

## 📁 Estrutura do Projeto

```
doemais/
├── frontend/          # Aplicação React
│   ├── src/
│   │   ├── components/    # Componentes reutilizáveis
│   │   ├── pages/         # Páginas da aplicação
│   │   └── ...
│   └── ...
├── backend/           # API NestJS
│   ├── src/
│   └── ...
└── README.md
```

## 🛠️ Como Executar

### Pré-requisitos
- Node.js (versão 16 ou superior)
- npm ou yarn

### Frontend
```bash
cd frontend
npm install
npm start
```

### Backend
```bash
cd backend
npm install
npm run start:dev
```

## 📱 Funcionalidades

### ✅ Implementadas
- [x] Página inicial com banner rotativo
- [x] Onde Doar - busca por CEP e mapa interativo
- [x] Área do Doador - cadastro no Clube DoeMais
- [x] Seja Parceiro - cadastro de organizações
- [x] Cadastro para Alertas
- [x] Navegação responsiva
- [x] Componentes reutilizáveis
- [x] Mapa interativo com Leaflet
- [x] Cards de localização

### 🔄 Em Desenvolvimento
- [ ] Integração com APIs de CEP
- [ ] Sistema de autenticação
- [ ] Dashboard administrativo
- [ ] Notificações push
- [ ] Sistema de avaliações

## 🤝 Como Contribuir

1. Faça um fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

## 👥 Equipe

Desenvolvido com ❤️ para facilitar doações e ajudar quem mais precisa.

---

**DoeMais** - Conectando corações, transformando vidas! 🌟