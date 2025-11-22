import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import FeatureSection from './components/FeatureSection';
import Services from './components/Services';
import Faq from './components/Faq';
import Contact from './components/Contact';
import Footer from './components/Footer';
import LoginModal from './components/LoginModal';

export type User = {
  role: 'admin' | 'driver';
};

const App: React.FC = () => {
  const [isLoginModalOpen, setLoginModalOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  const handleLogin = (user: User) => {
    setCurrentUser(user);
    setLoginModalOpen(false);
  };

  const handleLogout = () => {
    setCurrentUser(null);
  };

  return (
    <div className="bg-white font-sans">
      <Header 
        user={currentUser} 
        onLoginClick={() => setLoginModalOpen(true)} 
        onLogoutClick={handleLogout} 
      />
      <main>
        <Hero />
        <FeatureSection
          title="Mais segurança e agilidade com o"
          highlight="Comprovante de Entrega Digital"
          features={[
            'Chega de procurar comprovantes de entrega no armário! Acesse rapidamente o canhoto digital de cada entrega com poucos cliques;',
            'Colete facilmente a assinatura digital do recebedor antes de dar baixa na entrega;',
            'O motorista pode tirar fotos pelo aplicativo e enviar automaticamente para a torre de controle, registrando o histórico de todas as entregas.',
          ]}
          imageUrl="https://picsum.photos/seed/laptop1/600/400"
          imageAlt="Digital proof of delivery on a laptop"
        />
        <FeatureSection
          title="Mantenha o cliente informado com o"
          highlight="Rastreio de Entregas"
          features={[
            'Fidelize e melhore a experiência do cliente na entrega com informações online e em tempo real;',
            'Reduza chamados no SAC sobre as entregas disponibilizando o link de rastreio para cliente;',
            'Quando o motorista estiver chegando no endereço de entrega, seu cliente recebe uma mensagem por WhatsApp ou e-mail;',
            'O cliente se prepara para receber a entrega e você evita gastos com reentregas.',
          ]}
          imageUrl="https://picsum.photos/seed/mobiletrack/600/400"
          imageAlt="Delivery tracking on a mobile phone"
          reverse={true}
        />
        <FeatureSection
          title="Planejamento e mais produtividade com a"
          highlight="Roteirização Automática"
          features={[
            'Economize tempo e tenha mais agilidade no planejamento de rotas;',
            'Reduza custos com trajetos mais eficientes, com menor custo de combustível e diminua o lead time das entregas;',
            'Otimize as rotas e faça um melhor aproveitamento dos veículos e do tempo dos motoristas.',
          ]}
          imageUrl="https://picsum.photos/seed/maproute/600/400"
          imageAlt="Route planning on a map interface"
        />
        <FeatureSection
          title="Dashboards e indicadores para simplificar a"
          highlight="tomada de decisões"
          features={[
            'Tenha visibilidade de todos os dados para analisar e melhorar sua operação;',
            'Acompanhe a performance de entregas de cada motorista;',
            'Identifique e analise ocorrências recorrentes para tomar ações e evitar falhas no futuro.',
          ]}
          imageUrl="https://picsum.photos/seed/dashboard/600/400"
          imageAlt="Logistics dashboard with charts and graphs"
          reverse={true}
        />
        <Services />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <LoginModal 
        isOpen={isLoginModalOpen} 
        onClose={() => setLoginModalOpen(false)} 
        onLogin={handleLogin}
      />
    </div>
  );
};

export default App;