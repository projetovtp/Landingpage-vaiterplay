import React from 'react';
import { 
  Clock, 
  TrendingUp, 
  Shield, 
  Users, 
  Star, 
  Target,
  BarChart
} from 'lucide-react';

const Benefits = () => {
  const benefits = [
    {
      icon: Clock,
      title: 'Redução do tempo de atendimento',
      description: 'Automatize respostas e economize horas da sua equipe'
    },
    {
      icon: Shield,
      title: 'Menos erros de agenda',
      description: 'Sistema inteligente previne conflitos de horário'
    },
    {
      icon: TrendingUp,
      title: 'Aumento da ocupação',
      description: 'Não perca mais reservas por falta de resposta'
    },
    {
      icon: BarChart,
      title: 'Organização financeira clara',
      description: 'Controle pagamentos online e presenciais em um só lugar'
    },
    {
      icon: Star,
      title: 'Experiência melhor para o cliente',
      description: 'Atendimento rápido e profissional via WhatsApp'
    },
    {
      icon: Users,
      title: 'Atendimento profissional',
      description: 'mesmo sem equipe grande'
    },
    {
      icon: Target,
      title: 'Gestão moderna',
      description: 'com previsibilidade para crescer'
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-[#37648c] to-[#2d5070] text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16 max-w-4xl mx-auto">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            Mais ocupação, menos erro e atendimento profissional —{' '}
            <span className="text-[#f5c800]">mesmo com equipe pequena</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <div 
                key={index}
                className="group bg-white/10 backdrop-blur-sm p-8 rounded-2xl border border-white/20 hover:bg-white/15 transition-all duration-300 hover:scale-105 hover:shadow-2xl"
              >
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    <div className="p-3 bg-[#ff8219] rounded-xl transition-transform duration-300 group-hover:rotate-6">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">
                      {benefit.title}
                    </h3>
                    <p className="text-white/80">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Benefits;
