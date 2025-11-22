import React, { useState, useEffect } from 'react';
import { User } from '../App';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLogin: (user: User) => void;
}

const LoginModal: React.FC<LoginModalProps> = ({ isOpen, onClose, onLogin }) => {
  const [userType, setUserType] = useState<'admin' | 'driver'>('admin');
  const [modalView, setModalView] = useState<'login' | 'forgotPassword' | 'forgotPasswordSuccess'>('login');

  useEffect(() => {
    // Reset view when modal is reopened
    if (isOpen) {
      setModalView('login');
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin({ role: userType });
  };

  const handleForgotPasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setModalView('forgotPasswordSuccess');
  };

  const AdminForm = (
    <form className="space-y-4" onSubmit={handleFormSubmit}>
        <div>
            <label htmlFor="admin-email" className="block text-sm font-medium text-gray-700">Email</label>
            <input type="email" id="admin-email" placeholder="admin@empresa.com" required className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-purple-500 focus:border-purple-500" />
        </div>
        <div>
            <label htmlFor="admin-password" className="block text-sm font-medium text-gray-700">Senha</label>
            <input type="password" id="admin-password" placeholder="••••••••" required className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-purple-500 focus:border-purple-500" />
        </div>
        <div className="flex items-center justify-between text-sm">
            <div className="flex items-center">
                <input id="admin-remember-me" name="remember-me" type="checkbox" className="h-4 w-4 text-purple-600 focus:ring-purple-500 border-gray-300 rounded" />
                <label htmlFor="admin-remember-me" className="ml-2 block text-gray-900">Lembrar-me</label>
            </div>
            <div>
                <button type="button" onClick={() => setModalView('forgotPassword')} className="font-medium text-purple-600 hover:text-purple-500">Esqueceu sua senha?</button>
            </div>
        </div>
        <div>
            <button type="submit" className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-4 rounded-lg text-lg transition duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500">
                Entrar
            </button>
        </div>
    </form>
  );

  const DriverForm = (
      <form className="space-y-4" onSubmit={handleFormSubmit}>
          <div>
              <label htmlFor="driver-id" className="block text-sm font-medium text-gray-700">Email ou Código do Motorista</label>
              <input type="text" id="driver-id" placeholder="seu.email@empresa.com ou 12345" required className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-purple-500 focus:border-purple-500" />
          </div>
          <div>
              <label htmlFor="driver-password" className="block text-sm font-medium text-gray-700">Senha</label>
              <input type="password" id="driver-password" placeholder="••••••••" required className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-purple-500 focus:border-purple-500" />
          </div>
          <div className="flex items-center justify-between text-sm">
              <div className="flex items-center">
                  <input id="driver-remember-me" name="remember-me" type="checkbox" className="h-4 w-4 text-purple-600 focus:ring-purple-500 border-gray-300 rounded" />
                  <label htmlFor="driver-remember-me" className="ml-2 block text-gray-900">Lembrar-me</label>
              </div>
              <div>
                  <button type="button" onClick={() => setModalView('forgotPassword')} className="font-medium text-purple-600 hover:text-purple-500">Esqueceu sua senha?</button>
              </div>
          </div>
          <div>
              <button type="submit" className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-4 rounded-lg text-lg transition duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500">
                  Entrar
              </button>
          </div>
      </form>
  );

  const ForgotPasswordForm = (
    <div className="animate-fade-in-up">
        <div className="text-center mb-6">
            <h3 className="text-2xl font-bold text-gray-800">Recuperar Senha</h3>
            <p className="text-gray-500 mt-1">Insira seu email ou telefone para receber as instruções.</p>
        </div>
        <form className="space-y-4" onSubmit={handleForgotPasswordSubmit}>
            <div>
                <label htmlFor="recovery-contact" className="block text-sm font-medium text-gray-700">Email ou Celular</label>
                <input type="text" id="recovery-contact" placeholder="email@exemplo.com ou (11) 99999-9999" required className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-purple-500 focus:border-purple-500" />
            </div>
            <div>
                <button type="submit" className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-4 rounded-lg text-lg transition duration-300 transform hover:scale-105">
                    Enviar Instruções
                </button>
            </div>
            <div className="text-center pt-2">
                 <button type="button" onClick={() => setModalView('login')} className="font-medium text-purple-600 hover:text-purple-500 text-sm">
                    &larr; Voltar para o login
                </button>
            </div>
        </form>
    </div>
  );

  const ForgotPasswordSuccessView = (
    <div className="text-center animate-fade-in-up p-4">
        <div className="mx-auto bg-green-100 rounded-full h-16 w-16 flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
            </svg>
        </div>
        <h3 className="text-2xl font-bold text-gray-800 mt-4">Instruções Enviadas!</h3>
        <p className="text-gray-500 mt-2">Verifique sua caixa de entrada ou SMS e siga as instruções para redefinir sua senha.</p>
        <button
            onClick={() => setModalView('login')}
            className="mt-6 w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-4 rounded-lg text-lg transition duration-300"
        >
            Voltar para o login
        </button>
    </div>
  );
  
  const renderContent = () => {
    if (modalView === 'forgotPassword') {
        return ForgotPasswordForm;
    }
    if (modalView === 'forgotPasswordSuccess') {
        return ForgotPasswordSuccessView;
    }
    return (
        <div className="animate-fade-in-up">
            <h2 className="text-2xl font-bold text-center text-gray-800 mb-2">Acessar sua conta</h2>
            <p className="text-center text-gray-500 mb-6">Selecione seu tipo de perfil para continuar.</p>
            
            <div className="flex border-b mb-6">
                <button 
                    className={`flex-1 py-3 text-sm font-semibold transition-all duration-300 outline-none ${userType === 'admin' ? 'text-purple-600 border-b-2 border-purple-600' : 'text-gray-500 hover:text-gray-700'}`}
                    onClick={() => setUserType('admin')}
                    aria-pressed={userType === 'admin'}
                >
                    Administrador
                </button>
                <button
                    className={`flex-1 py-3 text-sm font-semibold transition-all duration-300 outline-none ${userType === 'driver' ? 'text-purple-600 border-b-2 border-purple-600' : 'text-gray-500 hover:text-gray-700'}`}
                    onClick={() => setUserType('driver')}
                    aria-pressed={userType === 'driver'}
                >
                    Motorista
                </button>
            </div>
            
            {userType === 'admin' ? AdminForm : DriverForm}
        </div>
    )
  }

  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-60 z-50 flex items-center justify-center p-4 transition-opacity duration-300" 
      onClick={onClose}
      aria-modal="true"
      role="dialog"
    >
      <div 
        className="bg-white rounded-xl shadow-2xl w-full max-w-md relative animate-fade-in-up" 
        onClick={(e) => e.stopPropagation()}
      >
        <button 
          onClick={onClose} 
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors z-10"
          aria-label="Close modal"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
        
        <div className="p-8">
            {renderContent()}
        </div>
      </div>
    </div>
  );
};

export default LoginModal;
