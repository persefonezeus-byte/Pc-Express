import React from 'react';
import LogoIcon from './icons/LogoIcon';
import { User } from '../App';

interface HeaderProps {
  user: User | null;
  onLoginClick: () => void;
  onLogoutClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ user, onLoginClick, onLogoutClick }) => {
  return (
    <header className="bg-gray-900/80 backdrop-blur-sm text-white sticky top-0 z-50">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <div className="flex items-center space-x-2">
            <div className="bg-teal-500 p-2 rounded-md">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 17v-2a4 4 0 00-4-4H3V9h2a4 4 0 004-4V3l4 4-4 4v-2H7a2 2 0 01-2 2h2a4 4 0 004 4v2l-4 4 4 4z" /></svg>
            </div>
            <span className="text-xl font-bold tracking-tight">Pc express</span>
        </div>
        <nav className="flex items-center space-x-4">
          {user ? (
            <>
              <span className="font-semibold">
                {user.role === 'admin' ? 'Painel do Admin' : 'Minhas Rotas'}
              </span>
              <button onClick={onLogoutClick} className="text-white font-bold py-2 px-4 rounded-lg hover:bg-gray-700/50 transition duration-300">
                Sair
              </button>
            </>
          ) : (
            <>
              <button onClick={onLoginClick} className="text-white font-bold py-2 px-4 rounded-lg hover:bg-gray-700/50 transition duration-300">
                Entrar
              </button>
              <a href="#contact" className="bg-purple-600 hover:bg-purple-700 text-white font-bold py-2 px-4 rounded-lg transition duration-300">
                Quero conhecer
              </a>
            </>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Header;