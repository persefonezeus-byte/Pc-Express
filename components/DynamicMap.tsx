import React, { useState } from 'react';

// Define the positions for the drivers on the map
const drivers = [
  { id: 1, top: '20%', left: '30%' },
  { id: 2, top: '50%', left: '50%' },
  { id: 3, top: '45%', left: '75%' },
  { id: 4, top: '70%', left: '25%' },
  { id: 5, top: '80%', left: '60%' },
];

const DynamicMap: React.FC = () => {
  const [scale, setScale] = useState(1);

  const handleZoom = (direction: 'in' | 'out') => {
    const zoomFactor = 0.2;
    if (direction === 'in') {
      setScale(prev => Math.min(prev + zoomFactor, 2.5)); // Max zoom 2.5x
    } else {
      setScale(prev => Math.max(prev - zoomFactor, 0.5)); // Min zoom 0.5x
    }
  };


  return (
    <div className="relative w-full h-full rounded-lg shadow-2xl overflow-hidden bg-gray-800">
        <div
            className="absolute top-0 left-0 w-full h-full transition-transform duration-300 ease-in-out"
            style={{
                transform: `scale(${scale})`,
                transformOrigin: 'center center',
            }}
        >
          {/* Map background image */}
          <img 
            src="https://images.unsplash.com/photo-1542903338-740b2b5a14d1?q=80&w=800&auto=format&fit=crop" 
            alt="Mapa com localizações de motoristas em tempo real" 
            className="w-full h-full object-cover opacity-30" 
          />
          <div className="absolute inset-0 bg-black/30"></div>

          {/* Driver icons */}
          {drivers.map((driver, index) => (
            <div
              key={driver.id}
              className="absolute transform -translate-x-1/2 -translate-y-1/2"
              style={{ top: driver.top, left: driver.left }}
            >
              <span className="relative flex h-4 w-4">
                <span 
                  className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75"
                  style={{ animationDuration: '1.5s', animationDelay: `${index * 0.2}s` }}
                ></span>
                <span className="relative inline-flex rounded-full h-4 w-4 bg-teal-500 border-2 border-white"></span>
              </span>
            </div>
          ))}
        </div>

      {/* UI elements on map (not scaled) */}
      <div className="absolute top-4 left-4 bg-white/90 p-3 rounded-lg shadow-lg backdrop-blur-sm">
        <h3 className="font-bold text-gray-800 text-sm">Rota 498</h3>
        <p className="text-xs text-gray-600">Motorista: João Silva</p>
        <div className="w-full bg-gray-200 rounded-full h-1.5 mt-2">
            <div className="bg-green-500 h-1.5 rounded-full" style={{width: '75%'}}></div>
        </div>
      </div>
       <div className="absolute bottom-4 right-4 bg-white/90 p-2 rounded-full shadow-lg backdrop-blur-sm">
         <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      </div>

       {/* Zoom Controls */}
      <div className="absolute bottom-16 right-4 flex flex-col space-y-2">
        <button onClick={() => handleZoom('in')} className="bg-white/90 text-gray-800 w-8 h-8 rounded-full shadow-lg flex items-center justify-center font-bold text-xl hover:bg-white transition-colors focus:outline-none focus:ring-2 focus:ring-purple-500">+</button>
        <button onClick={() => handleZoom('out')} className="bg-white/90 text-gray-800 w-8 h-8 rounded-full shadow-lg flex items-center justify-center font-bold text-2xl hover:bg-white transition-colors focus:outline-none focus:ring-2 focus:ring-purple-500">-</button>
      </div>
    </div>
  );
};

export default DynamicMap;