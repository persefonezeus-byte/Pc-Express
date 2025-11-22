import React from 'react';
import CheckIcon from './icons/CheckIcon';
import ArrowRightIcon from './icons/ArrowRightIcon';
import DynamicMap from './DynamicMap';

const Hero: React.FC = () => {
  return (
    <section className="bg-gray-900 text-white">
      <div className="container mx-auto px-6 py-16 md:py-24 grid md:grid-cols-2 gap-12 items-center">
        <div className="flex flex-col space-y-6">
            <div className="flex items-center space-x-3">
                 <div className="bg-teal-500 p-2 rounded-md">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 17v-2a4 4 0 00-4-4H3V9h2a4 4 0 004-4V3l4 4-4 4v-2H7a2 2 0 01-2 2h2a4 4 0 004 4v2l-4 4 4 4z" /></svg>
                </div>
                <span className="text-xl font-bold tracking-tight">Pc express</span>
            </div>
          <p className="text-teal-400 font-semibold uppercase tracking-wider">Sistema de Controle de Entregas</p>
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
            Controle total de suas <span className="text-teal-400">Entregas em tempo real</span>
          </h1>
          <ul className="space-y-4 text-gray-300">
            <li className="flex items-start">
              <div className="bg-green-500 rounded-full p-1 mr-4 mt-1 flex-shrink-0">
                <CheckIcon className="w-4 h-4 text-white" />
              </div>
              <span><strong>Torre de controle logística:</strong> acompanhe online as ocorrências e a localização dos motoristas para garantir entregas eficientes</span>
            </li>
            <li className="flex items-start">
               <div className="bg-green-500 rounded-full p-1 mr-4 mt-1 flex-shrink-0">
                <CheckIcon className="w-4 h-4 text-white" />
              </div>
              <span><strong>Comprovante de entrega digital:</strong> armazene os canhotos em segurança e acesse facilmente com poucos cliques</span>
            </li>
            <li className="flex items-start">
               <div className="bg-green-500 rounded-full p-1 mr-4 mt-1 flex-shrink-0">
                <CheckIcon className="w-4 h-4 text-white" />
              </div>
              <span><strong>Rastreio de entregas para o cliente:</strong> mantenha seu cliente informado sobre o andamento da entrega</span>
            </li>
             <li className="flex items-start">
               <div className="bg-green-500 rounded-full p-1 mr-4 mt-1 flex-shrink-0">
                <CheckIcon className="w-4 h-4 text-white" />
              </div>
              <span><strong>Roteirizador de entregas:</strong> ganhe mais produtividade, agilidade e redução de custos com a roteirização automática</span>
            </li>
          </ul>
          <div className="pt-4 flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <a href="#contact" className="inline-flex items-center bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-8 rounded-lg text-lg transition duration-300 transform hover:scale-105">
              Quero conhecer
              <ArrowRightIcon className="w-5 h-5 ml-2" />
            </a>
             <a href="#" className="inline-flex items-center bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white font-bold py-3 px-8 rounded-lg text-lg transition duration-300">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                Acompanhar minha entrega
            </a>
          </div>
        </div>
        <div className="hidden md:block h-[500px] lg:h-[600px]">
          <DynamicMap />
        </div>
      </div>
    </section>
  );
};

export default Hero;