
import React from 'react';
import ArrowRightIcon from './icons/ArrowRightIcon';

const faqs = [
  { q: 'O que é o Pc express?', a: 'É um sistema que simplifica a sua gestão de entregas, oferecendo controle total e online sobre todas as operações e localização de motoristas em tempo real.' },
  { q: 'Para quem é o Pc express?', a: 'Para transportadoras, embarcadores, e-commerces e distribuidoras que buscam eficiência e controle em suas operações logísticas.' },
  { q: 'O que é Torre de Controle Logística?', a: 'É uma central de monitoramento que permite acompanhar online o status das entregas, ocorrências e a localização exata dos motoristas.' },
  { q: 'Será que o motorista vai conseguir usar o aplicativo?', a: 'Sim! Nosso aplicativo é projetado para ser intuitivo e fácil de usar, mesmo para quem não tem muita familiaridade com tecnologia.' },
  { q: 'O aplicativo do motorista consome muito internet?', a: 'Não, o aplicativo é otimizado para consumir o mínimo de dados possível, garantindo funcionamento mesmo com conexões instáveis.' },
  { q: 'É possível integrar o Pc express ao meu ERP?', a: 'Sim, nosso sistema é projetado para se integrar com os principais ERPs e sistemas de gestão do mercado.' },
];

const Faq: React.FC = () => {
  return (
    <section className="bg-gray-50 py-16 md:py-24">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">Perguntas frequentes</h2>
        </div>
        <div className="max-w-3xl mx-auto mt-8 space-y-4">
          {faqs.map((faq, index) => (
            <details key={index} className="bg-white p-6 rounded-lg shadow-sm group" open={index === 0}>
              <summary className="font-semibold text-lg cursor-pointer flex justify-between items-center text-gray-800 list-none">
                {faq.q}
                <div className="transform transition-transform duration-300 group-open:rotate-90">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" /></svg>
                </div>
              </summary>
              <p className="mt-4 text-gray-600">
                {faq.a}
              </p>
            </details>
          ))}
        </div>
        <div className="text-center mt-12">
            <h3 className="text-xl font-semibold text-gray-700">Ainda tem dúvidas?</h3>
            <a href="#contact" className="text-purple-600 hover:text-purple-800 font-bold inline-flex items-center mt-2 transition-colors">
                Converse com um dos nossos especialistas <ArrowRightIcon className="w-4 h-4 ml-2" />
            </a>
        </div>
      </div>
    </section>
  );
};

export default Faq;
