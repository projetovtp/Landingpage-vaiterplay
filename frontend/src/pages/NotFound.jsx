import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Home, ArrowLeft } from 'lucide-react';
import logo from '../assets/logo-VTP-branco.png';

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-[#37648c] to-[#2d5070] flex items-center justify-center px-4">
      <div className="text-center max-w-2xl mx-auto">
        {/* Logo */}
        <div className="mb-8">
          <img 
            src={logo}
            alt="VaiTerPlay - Sistema de agendamento de quadras"
            className="h-16 w-auto mx-auto"
          />
        </div>

        {/* 404 Number */}
        <h1 className="text-9xl font-bold text-white/20 mb-4">404</h1>
        
        {/* Title */}
        <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4">
          Página não encontrada
        </h2>
        
        {/* Description */}
        <p className="text-xl text-white/80 mb-8 leading-relaxed">
          Ops! A página que você está procurando não existe ou foi movida.
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            onClick={() => navigate('/')}
            className="bg-[#ff8219] hover:bg-[#e67415] text-white font-semibold px-8 py-6 text-lg rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-xl"
          >
            <Home className="w-5 h-5 mr-2" />
            Voltar para o início
          </Button>
          <Button
            variant="outline"
            onClick={() => navigate(-1)}
            className="border-2 border-white/30 text-white hover:bg-white/10 font-semibold px-8 py-6 text-lg rounded-xl transition-all duration-300"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Voltar
          </Button>
        </div>

        {/* Helpful Links */}
        <div className="mt-12 pt-8 border-t border-white/20">
          <p className="text-white/60 mb-4">Ou acesse:</p>
          <div className="flex flex-wrap justify-center gap-4">
            <button
              onClick={() => navigate('/')}
              className="text-white/80 hover:text-[#ff8219] transition-colors"
            >
              Início
            </button>
            <button
              onClick={() => {
                navigate('/');
                setTimeout(() => {
                  document.getElementById('contato')?.scrollIntoView({ behavior: 'smooth' });
                }, 100);
              }}
              className="text-white/80 hover:text-[#ff8219] transition-colors"
            >
              Contato
            </button>
            <button
              onClick={() => navigate('/login')}
              className="text-white/80 hover:text-[#ff8219] transition-colors"
            >
              Login
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
