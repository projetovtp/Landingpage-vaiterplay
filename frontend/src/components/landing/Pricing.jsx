import React from 'react';
import { Check, DollarSign, ArrowRight } from 'lucide-react';
import { Button } from '../ui/button';

const Pricing = () => {
  return (
    <section id="preco" className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Cobrança{' '}
            <span className="text-[#ff8219]">justa</span>,{' '}
            <span className="text-[#37648c]">previsível</span> e{' '}
            <span className="text-[#f5c800]">proporcional</span> ao uso
          </h2>
          <p className="text-xl text-gray-600">
            O modelo do VTP foi pensado para você pagar pelo que realmente usa e pelo resultado gerado — sem surpresa e sem mensalidade desnecessária.
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          {/* Payment Flexibility Banner */}
          <div className="bg-gradient-to-r from-[#37648c]/10 via-[#f5c800]/10 to-[#ff8219]/10 border-2 border-[#ff8219]/20 rounded-2xl p-6 mb-10">
            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0 p-3 bg-[#ff8219] rounded-xl">
                <DollarSign className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  Flexibilidade Total de Pagamento
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  Seus clientes podem <strong>pagar online no momento da reserva</strong> ou escolher <strong>pagar presencialmente na quadra</strong>. O sistema marca como "pendente" e você controla tudo pelo painel. Máxima flexibilidade para o cliente e organização para você.
                </p>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Reservas Offline */}
            <div className="group relative bg-gradient-to-br from-orange-50 to-white p-10 rounded-3xl border-2 border-orange-100 hover:border-[#ff8219] transition-all duration-300 hover:shadow-2xl hover:-translate-y-2">
              <div className="mb-6">
                <div className="inline-flex p-4 bg-[#ff8219]/10 rounded-2xl mb-4">
                  <DollarSign className="w-10 h-10 text-[#ff8219]" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  Reservas Offline
                </h3>
                <p className="text-gray-600">
                  Feitas pela equipe ou manualmente no sistema
                </p>
              </div>

              <div className="mb-6">
                <div className="flex items-baseline">
                  <span className="text-5xl font-bold text-[#ff8219]">R$ 1</span>
                  <span className="text-xl text-gray-600 ml-2">por quadra agendada</span>
                </div>
              </div>

              <ul className="space-y-3">
                {[
                  'Sem mensalidade fixa',
                  'Pague apenas pelo que usar',
                  'Aceita pagamento presencial',
                  'Sem limite de usuários',
                  'Suporte incluído'
                ].map((item, index) => (
                  <li key={index} className="flex items-center space-x-3">
                    <Check className="w-5 h-5 text-[#ff8219] flex-shrink-0" />
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Agendamentos Online */}
            <div className="group relative bg-gradient-to-br from-blue-50 to-white p-10 rounded-3xl border-2 border-blue-100 hover:border-[#37648c] transition-all duration-300 hover:shadow-2xl hover:-translate-y-2">
              <div className="mb-6">
                <div className="inline-flex p-4 bg-[#37648c]/10 rounded-2xl mb-4">
                  <DollarSign className="w-10 h-10 text-[#37648c]" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  Agendamentos Online
                </h3>
                <p className="text-gray-600">
                  Realizados pelos clientes via WhatsApp
                </p>
              </div>

              <div className="mb-6">
                <div className="flex items-baseline">
                  <span className="text-5xl font-bold text-[#37648c]">5%</span>
                  <span className="text-xl text-gray-600 ml-2">sobre o valor da reserva</span>
                </div>
              </div>

              <ul className="space-y-3">
                {[
                  'Automação completa',
                  'Cliente agenda direto',
                  'Pagamento online integrado',
                  'Reduz trabalho da equipe',
                  'Aumenta taxa de ocupação'
                ].map((item, index) => (
                  <li key={index} className="flex items-center space-x-3">
                    <Check className="w-5 h-5 text-[#37648c] flex-shrink-0" />
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Trust Badge */}
          <div className="mt-12 text-center">
            <div className="inline-flex items-center space-x-2 px-6 py-3 bg-gray-50 rounded-full border border-gray-200">
              <Check className="w-5 h-5 text-green-600" />
              <span className="text-gray-700 font-medium">
                Transparente, simples de entender e fácil de controlar
              </span>
            </div>
          </div>

          {/* CTA Section */}
          <div className="mt-12 bg-gradient-to-r from-[#ff8219]/10 to-[#37648c]/10 rounded-2xl p-8 text-center border border-[#ff8219]/20">
            <h3 className="text-2xl font-bold text-gray-900 mb-3">
              Modelo de cobrança justo para o seu negócio
            </h3>
            <p className="text-gray-600 mb-6 text-lg">
              Sem compromisso, sem mensalidade fixa. Comece hoje e pague apenas pelo que usar.
            </p>
            <Button 
              size="lg"
              className="bg-[#ff8219] hover:bg-[#e67415] text-white font-semibold px-10 py-6 text-lg rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-xl"
              onClick={() => document.getElementById('contato')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Solicitar proposta personalizada
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
