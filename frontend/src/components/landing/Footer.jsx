import React from 'react';
import { Mail, MessageCircle } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-300 py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Logo & Description */}
          <div className="space-y-4">
            <img 
              src="https://customer-assets.emergentagent.com/job_gestao-quadras/artifacts/vrn6d2j7_Logos%20PNG%20-%20Vai%20Ter%20Play_Logotipo-02%20%281%29.png"
              alt="VaiTerPlay"
              className="h-10 w-auto brightness-0 invert"
            />
            <p className="text-sm leading-relaxed">
              Sistema de agendamento de quadras integrado ao WhatsApp
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-white mb-4">Links Rápidos</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <button 
                  onClick={() => document.getElementById('como-funciona')?.scrollIntoView({ behavior: 'smooth' })}
                  className="hover:text-[#ff8219] transition-colors"
                >
                  Como funciona
                </button>
              </li>
              <li>
                <button 
                  onClick={() => document.getElementById('funcionalidades')?.scrollIntoView({ behavior: 'smooth' })}
                  className="hover:text-[#ff8219] transition-colors"
                >
                  Funcionalidades
                </button>
              </li>
              <li>
                <button 
                  onClick={() => document.getElementById('preco')?.scrollIntoView({ behavior: 'smooth' })}
                  className="hover:text-[#ff8219] transition-colors"
                >
                  Preço
                </button>
              </li>
              <li>
                <button 
                  onClick={() => document.getElementById('faq')?.scrollIntoView({ behavior: 'smooth' })}
                  className="hover:text-[#ff8219] transition-colors"
                >
                  FAQ
                </button>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-white mb-4">Contato</h3>
            <div className="space-y-3">
              <a 
                href="https://wa.me/5511999999999" 
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 text-sm hover:text-[#ff8219] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp</span>
              </a>
              <a 
                href="mailto:contato@vaiterplay.com" 
                className="flex items-center space-x-2 text-sm hover:text-[#ff8219] transition-colors"
              >
                <Mail className="w-4 h-4" />
                <span>contato@vaiterplay.com</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8 mt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-sm">
              © {currentYear} VaiTerPlay (VTP). Todos os direitos reservados.
            </p>
            <div className="flex space-x-6 text-sm">
              <a href="#" className="hover:text-[#ff8219] transition-colors">
                Política de privacidade
              </a>
              <a href="#" className="hover:text-[#ff8219] transition-colors">
                Termos de uso
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
