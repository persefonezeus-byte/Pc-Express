
import React from 'react';

const ClientLogos: React.FC = () => {
  const logos = ['adidas', 'dhl', 'tommy', 'lorenzetti', 'dori', 'positivo', 'dudalina', 'ellus', 'unisys-1', 'vedacit', 'tecfil', 'cromex'];

  return (
    <div className="py-16 bg-white">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-2">Mais de 1.700 clientes em todo o Brasil!</h2>
        <p className="text-gray-600 mb-12">Integrado aos sistemas que você já utiliza</p>
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-8 items-center">
          {logos.map((logo, index) => (
            <div key={index} className="flex justify-center">
              <img 
                src={`https://picsum.photos/seed/${logo}/150/50?grayscale`} 
                alt={`${logo} logo`} 
                className="h-8 object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ClientLogos;
