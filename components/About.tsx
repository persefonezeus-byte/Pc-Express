
import React from 'react';

const stats = [
  { value: '+28', label: 'anos no mercado' },
  { value: '+430 mi', label: 'NFs processadas' },
  { value: '+2,4 bi', label: 'Negócio fechado' },
  { value: '+62 mil', label: 'Usuários' },
];

const About: React.FC = () => {
  return (
    <section className="bg-white py-16 md:py-24">
      <div className="container mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">Quem somos?</h2>
          <p className="text-gray-600 leading-relaxed">
            A Pc express desenvolve softwares e aplicativos para simplificar a vida dos profissionais que trabalham com logística e transporte em transportadoras, embarcadores, e-commerces e distribuidoras.
          </p>
          <p className="text-gray-600 leading-relaxed">
            Hoje, já são mais de 62 mil profissionais que têm um controle mais eficiente e conseguiram crescer e faturar mais, usando nossas soluções e contando com o apoio dos profissionais aqui da Pc express.
          </p>
        </div>
        <div className="space-y-8">
          <img src="https://picsum.photos/seed/team/600/400" alt="Pc express team" className="rounded-lg shadow-xl" />
          <div className="grid grid-cols-2 gap-8 text-center">
            {stats.map((stat, index) => (
              <div key={index}>
                <p className="text-3xl font-bold text-teal-500">{stat.value}</p>
                <p className="text-gray-500">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
