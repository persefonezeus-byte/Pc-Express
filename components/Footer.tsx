import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-gray-400">
      <div className="container mx-auto px-6 py-12">
        <div className="flex justify-center md:justify-start text-center md:text-left">
          <div className="space-y-4 max-w-md">
             <div className="flex items-center space-x-3 justify-center md:justify-start">
                 <div className="bg-teal-500 p-2 rounded-md">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 17v-2a4 4 0 00-4-4H3V9h2a4 4 0 004-4V3l4 4-4 4v-2H7a2 2 0 01-2 2h2a4 4 0 004 4v2l-4 4 4 4z" /></svg>
                </div>
                <span className="text-xl text-white font-bold tracking-tight">Pc express</span>
            </div>
            <p className="text-sm">
              Desenvolvemos softwares e aplicativos para simplificar a vida dos profissionais que trabalham com logística e transporte.
            </p>
          </div>
        </div>
        <div className="mt-8 border-t border-gray-800 pt-6 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} Pc express. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;