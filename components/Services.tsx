
import React from 'react';

const services = [
  { title: 'Consultoria dedicada', description: '(mentoria e orientações)', icon: '💬' },
  { title: 'Treinamentos ao vivo', description: '(online e interativo)', icon: '🎓' },
  { title: 'EAD', description: '(vídeos gravados e curso com certificado)', icon: '🎬' },
  { title: 'Suporte ao Cliente', description: '(mentoria e orientações)', icon: '🎧' },
  { title: 'Atualizações do sistema', description: '(melhorias e novas funcionalidades)', icon: '🚀' },
  { title: 'Central de sugestões', description: 'de melhoria', icon: '💡' },
  { title: 'Central de Ajuda', description: '(Respostas rápidas para Perguntas Frequentes)', icon: '❓' },
  { title: 'Divulgação e networking', description: '(Grupo no WhatsApp para novos negócios)', icon: '🤝' },
];

const Services: React.FC = () => {
  return (
    <section className="bg-gray-50 py-16 md:py-24">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Muito além do sistema!</h2>
        <p className="text-lg text-gray-600 mb-12">Veja o que mais você terá com a Pc express</p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div key={index} className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 flex flex-col items-center text-center">
              <div className="text-4xl mb-4">{service.icon}</div>
              <h3 className="text-lg font-semibold text-gray-800">{service.title}</h3>
              <p className="text-gray-500 text-sm">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
