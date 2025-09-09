import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/common/Header';
import Footer from './components/common/Footer';
import Home from './pages/Home';
import OndeDoar from './pages/OndeDoar';
import ClubeDoeMais from './pages/ClubeDoeMais';
import SejaParceiro from './pages/SejaParceiro';
import CadastroAlertas from './pages/CadastroAlertas';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/onde-doar" element={<OndeDoar />} />
            <Route path="/clube-doemais" element={<ClubeDoeMais />} />
            <Route path="/seja-parceiro" element={<SejaParceiro />} />
            <Route path="/cadastro-alertas" element={<CadastroAlertas />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
