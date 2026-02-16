import React from 'react';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { CheckCircle } from 'lucide-react';

const TargetAudience = () => {
  const audiences = [
    'Beach Tennis',
    'Poliesportivas',
    'Clubes',
    'Complexos',
    'Centros esportivos',
    'Quadras de Tênis',
    'Arenas',
    'Futebol Society'
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 via-yellow-50/20 to-orange-50/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Feito para a realidade das{' '}
              <span className="text-[#ff8219]">quadras brasileiras</span>
            </h2>
            <p className="text-xl text-gray-600 leading-relaxed">
              Desenvolvido especialmente para arenas de beach tennis, quadras poliesportivas, centros esportivos, clubes e complexos esportivos. O VTP nasce com foco em simplificar a gestão sem complicar a operação.
            </p>
          </div>

          {/* Image Grid */}
          <div className="grid md:grid-cols-2 gap-6 mb-12">
            <div className="relative rounded-2xl overflow-hidden shadow-xl group">
              <img 
                src="https://images.unsplash.com/photo-1504450758481-7338eba7524a"
                alt="Arena esportiva"
                className="w-full h-[300px] object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
              <div className="absolute bottom-6 left-6">
                <p className="text-white text-2xl font-bold">Arenas e Complexos</p>
              </div>
            </div>

            <div className="relative rounded-2xl overflow-hidden shadow-xl group">
              <img 
                src="https://images.unsplash.com/photo-1533923156502-be31530547c4"
                alt="Quadra poliesportiva"
                className="w-full h-[300px] object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
              <div className="absolute bottom-6 left-6">
                <p className="text-white text-2xl font-bold">Quadras Poliesportivas</p>
              </div>
            </div>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap justify-center gap-3">
            {audiences.map((audience, index) => (
              <Badge 
                key={index}
                className="px-6 py-3 text-base bg-white border-2 border-gray-200 text-gray-700 hover:border-[#ff8219] hover:text-[#ff8219] transition-all duration-300 hover:scale-105 cursor-default"
              >
                {audience}
              </Badge>
            ))}
          </div>

          {/* CTA Section */}
          <div className="mt-12 text-center">
            <div className="bg-white rounded-2xl p-8 shadow-lg border-2 border-[#37648c]/20">
              <div className="flex items-center justify-center mb-4">
                <CheckCircle className="w-8 h-8 text-[#ff8219] mr-3" />
                <h3 className="text-2xl font-bold text-gray-900">
                  Sua quadra se encaixa perfeitamente
                </h3>
              </div>
              <p className="text-gray-600 mb-6 text-lg">
                Independente do tipo ou tamanho, o VTP foi feito para facilitar sua gestão
              </p>
              <Button 
                size="lg"
                className="bg-[#37648c] hover:bg-[#2d5070] text-white font-semibold px-10 py-6 text-lg rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-xl"
                onClick={() => document.getElementById('contato')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Agendar demonstração personalizada
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TargetAudience;
