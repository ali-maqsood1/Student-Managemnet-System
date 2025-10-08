import React from 'react';
import WelcomeStation from '../components/WelcomeStation';
import ActionButtons from '../components/ActionButtons';
import Footer from '../components/Footer';

const Home = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-dark-bg via-gray-900 to-dark-bg">
      <div className="container mx-auto px-4 py-8 min-h-screen flex flex-col">
        <main className="flex-1 flex items-center justify-center">
          <div className="w-full max-w-4xl">
            <WelcomeStation />
            <ActionButtons />
          </div>
        </main>
        <Footer />
      </div>
    </div>
  );
};

export default Home;