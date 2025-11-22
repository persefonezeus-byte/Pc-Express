
import React from 'react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="bg-white py-16 md:py-24">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 leading-tight">
            Quer ter o controle total das suas entregas com o <span className="text-teal-500">Pc express?</span>
          </h2>
          <p className="mt-4 text-lg text-gray-600">Solicite contato e receba uma demonstração!</p>
        </div>
        <div className="max-w-2xl mx-auto mt-12 bg-gray-50 p-8 rounded-lg shadow-lg">
          <p className="text-center text-gray-700 mb-6">Preencha o formulário abaixo e entraremos em contato com você:</p>
          <form className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="first-name" className="block text-sm font-medium text-gray-700">Primeiro nome*</label>
                <input type="text" id="first-name" placeholder="Como você prefere ser chamado" className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-purple-500 focus:border-purple-500" />
              </div>
              <div>
                <label htmlFor="company-name" className="block text-sm font-medium text-gray-700">Nome da empresa*</label>
                <input type="text" id="company-name" placeholder="Sua empresa" className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-purple-500 focus:border-purple-500" />
              </div>
            </div>
            <div>
              <label htmlFor="role" className="block text-sm font-medium text-gray-700">Qual é o seu cargo?*</label>
              <select id="role" className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-purple-500 focus:border-purple-500">
                <option>Selecione</option>
                <option>Diretor(a) / Sócio(a)</option>
                <option>Gerente</option>
                <option>Coordenador(a)</option>
                <option>Analista</option>
                <option>Outro</option>
              </select>
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email corporativo*</label>
              <input type="email" id="email" placeholder="seu.email@empresa.com" className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-purple-500 focus:border-purple-500" />
            </div>
            <div>
              <label htmlFor="phone" className="block text-sm font-medium text-gray-700">Número de telefone ou WhatsApp (com DDD)*</label>
              <div className="mt-1 flex rounded-md shadow-sm">
                 <span className="inline-flex items-center px-3 rounded-l-md border border-r-0 border-gray-300 bg-gray-50 text-gray-500 text-sm">+55</span>
                <input type="tel" id="phone" className="flex-1 block w-full min-w-0 rounded-none rounded-r-md px-3 py-2 border-gray-300 focus:outline-none focus:ring-purple-500 focus:border-purple-500" />
              </div>
            </div>
            <div>
              <button type="submit" className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-4 rounded-lg text-lg transition duration-300 transform hover:scale-105">
                Enviar Solicitação
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
